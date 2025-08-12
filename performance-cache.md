# Performance e Cache - Estratégias de Otimização

## 1. ARQUITETURA DE CACHE

### Estrutura Multi-Level Cache
```
┌─────────────────────────────────────────────────────────────┐
│                    CDN (CloudFlare)                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Browser   │  │  API Gateway│  │   Nginx     │        │
│  │    Cache    │  │   Cache     │  │   Cache     │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │ Application │  │    Redis    │  │ PostgreSQL  │        │
│  │    Cache    │  │  (L1 Cache) │  │  Query Cache│        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

### Cache Strategy por Tipo de Dados
| Tipo de Dado | TTL | Estratégia | Storage |
|--------------|-----|------------|---------|
| User Profile | 30min | Cache-aside | Redis |
| Permissions | 15min | Write-through | Redis |
| Cost Centers | 1h | Cache-aside | Redis |
| Suppliers | 2h | Cache-aside | Redis |
| Dashboard KPIs | 5min | Write-behind | Redis |
| Reports | 30min | Cache-aside | Redis |
| Lookup Tables | 24h | Preload | Memory |

## 2. REDIS CACHE IMPLEMENTATION

### Cache Service
```typescript
import Redis from 'ioredis';

interface CacheOptions {
  ttl?: number; // Time to live in seconds
  prefix?: string;
  serialize?: boolean;
  compress?: boolean;
}

class CacheService {
  private redis: Redis;
  private defaultTTL = 3600; // 1 hour
  
  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST,
      port: parseInt(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      retryDelayOnFailover: 100,
      enableReadyCheck: false,
      maxRetriesPerRequest: 3,
      lazyConnect: true,
      
      // Connection pooling
      family: 4,
      keepAlive: true,
      
      // Clustering (se necessário)
      enableOfflineQueue: false
    });
  }
  
  async get<T>(key: string, options: CacheOptions = {}): Promise<T | null> {
    try {
      const cacheKey = this.buildKey(key, options.prefix);
      const value = await this.redis.get(cacheKey);
      
      if (!value) return null;
      
      return options.serialize ? JSON.parse(value) : value as T;
    } catch (error) {
      console.error(`Cache get error for key ${key}:`, error);
      return null; // Fail gracefully
    }
  }
  
  async set<T>(
    key: string, 
    value: T, 
    options: CacheOptions = {}
  ): Promise<boolean> {
    try {
      const cacheKey = this.buildKey(key, options.prefix);
      const ttl = options.ttl || this.defaultTTL;
      const serializedValue = options.serialize ? 
        JSON.stringify(value) : String(value);
      
      const result = await this.redis.setex(cacheKey, ttl, serializedValue);
      return result === 'OK';
    } catch (error) {
      console.error(`Cache set error for key ${key}:`, error);
      return false;
    }
  }
  
  async invalidate(pattern: string, prefix?: string): Promise<number> {
    try {
      const searchPattern = this.buildKey(pattern, prefix);
      const keys = await this.redis.keys(searchPattern);
      
      if (keys.length === 0) return 0;
      
      return await this.redis.del(...keys);
    } catch (error) {
      console.error(`Cache invalidation error for pattern ${pattern}:`, error);
      return 0;
    }
  }
  
  async mget<T>(keys: string[], options: CacheOptions = {}): Promise<(T | null)[]> {
    try {
      const cacheKeys = keys.map(key => this.buildKey(key, options.prefix));
      const values = await this.redis.mget(...cacheKeys);
      
      return values.map(value => {
        if (!value) return null;
        return options.serialize ? JSON.parse(value) : value as T;
      });
    } catch (error) {
      console.error('Cache mget error:', error);
      return keys.map(() => null);
    }
  }
  
  async mset<T>(
    entries: Array<{key: string; value: T}>, 
    options: CacheOptions = {}
  ): Promise<boolean> {
    try {
      const ttl = options.ttl || this.defaultTTL;
      const pipeline = this.redis.pipeline();
      
      for (const entry of entries) {
        const cacheKey = this.buildKey(entry.key, options.prefix);
        const value = options.serialize ? 
          JSON.stringify(entry.value) : String(entry.value);
        pipeline.setex(cacheKey, ttl, value);
      }
      
      const results = await pipeline.exec();
      return results?.every(([err, result]) => !err && result === 'OK') || false;
    } catch (error) {
      console.error('Cache mset error:', error);
      return false;
    }
  }
  
  private buildKey(key: string, prefix?: string): string {
    const parts = ['suprimentos'];
    if (prefix) parts.push(prefix);
    parts.push(key);
    return parts.join(':');
  }
}

// Singleton instance
export const cacheService = new CacheService();
```

### Cache-Aside Pattern Implementation
```typescript
class SolicitationRepository {
  constructor(
    private database: Database,
    private cache: CacheService
  ) {}
  
  async findById(id: string): Promise<Solicitation | null> {
    const cacheKey = `solicitation:${id}`;
    
    // Try cache first
    let solicitation = await this.cache.get<Solicitation>(cacheKey, {
      serialize: true,
      ttl: 1800 // 30 minutes
    });
    
    if (solicitation) {
      return solicitation;
    }
    
    // Cache miss - fetch from database
    solicitation = await this.database.query(
      'SELECT * FROM solicitations WHERE id = $1',
      [id]
    );
    
    if (solicitation) {
      // Cache for future requests
      await this.cache.set(cacheKey, solicitation, {
        serialize: true,
        ttl: 1800
      });
    }
    
    return solicitation;
  }
  
  async update(id: string, data: Partial<Solicitation>): Promise<Solicitation> {
    // Update database
    const updated = await this.database.query(
      'UPDATE solicitations SET ... WHERE id = $1 RETURNING *',
      [id]
    );
    
    // Invalidate cache
    await this.cache.invalidate(`solicitation:${id}`);
    
    // Invalidate related caches
    await this.cache.invalidate(`user:${updated.requesterId}:solicitations`);
    await this.cache.invalidate(`dashboard:kpis`);
    
    return updated;
  }
}
```

### Write-Through Cache for Critical Data
```typescript
class UserPermissionService {
  async updateUserRole(userId: string, newRole: string): Promise<void> {
    // Write to database first
    await this.database.query(
      'UPDATE users SET role = $1, updated_at = NOW() WHERE id = $2',
      [newRole, userId]
    );
    
    // Update cache immediately (write-through)
    const permissions = await this.getRolePermissions(newRole);
    await this.cache.set(`user:${userId}:permissions`, permissions, {
      serialize: true,
      ttl: 900 // 15 minutes
    });
    
    // Invalidate user sessions to force re-authentication
    await this.invalidateUserSessions(userId);
  }
  
  async getUserPermissions(userId: string): Promise<string[]> {
    const cacheKey = `user:${userId}:permissions`;
    
    let permissions = await this.cache.get<string[]>(cacheKey, {
      serialize: true
    });
    
    if (!permissions) {
      const user = await this.database.query(
        'SELECT role FROM users WHERE id = $1',
        [userId]
      );
      
      permissions = await this.getRolePermissions(user.role);
      
      await this.cache.set(cacheKey, permissions, {
        serialize: true,
        ttl: 900
      });
    }
    
    return permissions;
  }
}
```

## 3. DATABASE OPTIMIZATION

### Query Optimization
```sql
-- Índices estratégicos
CREATE INDEX CONCURRENTLY idx_solicitations_status_created 
  ON solicitations(status, created_at DESC)
  WHERE status IN ('fila_solicitacao', 'aprovacao_diretoria', 'cotacao');

CREATE INDEX CONCURRENTLY idx_solicitations_requester_status 
  ON solicitations(requester_id, status, created_at DESC);

CREATE INDEX CONCURRENTLY idx_approval_history_solicitation_step 
  ON approval_history(solicitation_id, step_number, performed_at DESC);

-- Índice parcial para solicitações ativas
CREATE INDEX CONCURRENTLY idx_active_solicitations 
  ON solicitations(created_at DESC, total_value)
  WHERE status NOT IN ('concluido', 'arquivado_concluido', 'arquivado_reprovado');

-- Índice funcional para busca de texto
CREATE INDEX CONCURRENTLY idx_solicitations_search 
  ON solicitations USING gin(to_tsvector('portuguese', title || ' ' || description));

-- Particionamento por data (para tabelas grandes)
CREATE TABLE solicitations_2024 PARTITION OF solicitations 
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

CREATE TABLE solicitations_2025 PARTITION OF solicitations 
  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');
```

### Connection Pooling
```typescript
import { Pool, PoolConfig } from 'pg';

const poolConfig: PoolConfig = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  
  // Connection pool settings
  min: 5,           // Minimum connections
  max: 30,          // Maximum connections
  idleTimeoutMillis: 30000,  // 30 seconds
  connectionTimeoutMillis: 5000, // 5 seconds
  
  // Performance settings
  statement_timeout: 30000,  // 30 seconds
  query_timeout: 25000,      // 25 seconds
  
  // SSL settings
  ssl: process.env.NODE_ENV === 'production' ? {
    rejectUnauthorized: false
  } : false
};

const pool = new Pool(poolConfig);

class Database {
  async query(text: string, params?: any[]): Promise<any> {
    const client = await pool.connect();
    
    try {
      const start = Date.now();
      const result = await client.query(text, params);
      const duration = Date.now() - start;
      
      // Log slow queries
      if (duration > 1000) {
        console.warn(`Slow query detected (${duration}ms):`, {
          query: text,
          params: params?.slice(0, 3), // Log only first 3 params for security
          duration
        });
      }
      
      return result.rows;
    } finally {
      client.release();
    }
  }
  
  async transaction<T>(callback: (client: any) => Promise<T>): Promise<T> {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      const result = await callback(client);
      await client.query('COMMIT');
      return result;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
}
```

## 4. API PERFORMANCE OPTIMIZATION

### Response Caching Middleware
```typescript
import { createHash } from 'crypto';

interface CacheMiddlewareOptions {
  ttl: number;
  keyGenerator?: (req: Request) => string;
  shouldCache?: (req: Request, res: Response) => boolean;
  varyBy?: string[]; // Cache variation by headers
}

const cacheMiddleware = (options: CacheMiddlewareOptions) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // Skip cache for non-GET requests
    if (req.method !== 'GET') {
      return next();
    }
    
    // Generate cache key
    const baseKey = options.keyGenerator ? 
      options.keyGenerator(req) : 
      `${req.path}:${req.query ? JSON.stringify(req.query) : ''}`;
    
    // Add user context to cache key for personalized responses
    const userKey = req.user ? `:user:${req.user.sub}` : '';
    
    // Add variation headers
    let varyKey = '';
    if (options.varyBy) {
      const varyValues = options.varyBy.map(header => 
        req.get(header) || ''
      ).join(':');
      varyKey = `:vary:${createHash('md5').update(varyValues).digest('hex')}`;
    }
    
    const cacheKey = `api:response:${baseKey}${userKey}${varyKey}`;
    
    // Try to get from cache
    const cached = await cacheService.get<{
      data: any;
      headers: Record<string, string>;
      status: number;
    }>(cacheKey, { serialize: true });
    
    if (cached) {
      // Set cached headers
      Object.entries(cached.headers).forEach(([key, value]) => {
        res.set(key, value);
      });
      
      res.set('X-Cache', 'HIT');
      return res.status(cached.status).json(cached.data);
    }
    
    // Cache miss - intercept response
    const originalJson = res.json;
    
    res.json = function(data: any) {
      const shouldCache = options.shouldCache ? 
        options.shouldCache(req, res) : 
        res.statusCode === 200;
      
      if (shouldCache) {
        const cacheData = {
          data,
          headers: {
            'Content-Type': 'application/json',
            'X-Cache': 'MISS'
          },
          status: res.statusCode
        };
        
        // Cache asynchronously (don't block response)
        setImmediate(() => {
          cacheService.set(cacheKey, cacheData, {
            serialize: true,
            ttl: options.ttl
          });
        });
      }
      
      res.set('X-Cache', 'MISS');
      return originalJson.call(this, data);
    };
    
    next();
  };
};

// Usage examples
app.get('/api/v1/cost-centers', 
  cacheMiddleware({ ttl: 3600 }), // 1 hour cache
  costCenterController.list
);

app.get('/api/v1/dashboard/kpis',
  cacheMiddleware({ 
    ttl: 300, // 5 minutes
    varyBy: ['X-Department-ID'],
    shouldCache: (req, res) => res.statusCode === 200
  }),
  dashboardController.getKPIs
);
```

### Pagination and Filtering Optimization
```typescript
interface PaginationOptions {
  page: number;
  limit: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

interface FilterOptions {
  status?: string[];
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  costCenterIds?: string[];
}

class OptimizedRepository {
  async findSolicitations(
    filters: FilterOptions,
    pagination: PaginationOptions,
    userId: string
  ): Promise<{ data: Solicitation[]; total: number; hasMore: boolean }> {
    
    // Build dynamic query with indexed conditions
    let baseQuery = `
      FROM solicitations s
      JOIN users u ON s.requester_id = u.id
      JOIN cost_centers cc ON s.cost_center_id = cc.id
      WHERE 1=1
    `;
    
    const params: any[] = [];
    let paramIndex = 0;
    
    // Add filters with proper indexing
    if (filters.status?.length) {
      baseQuery += ` AND s.status = ANY($${++paramIndex})`;
      params.push(filters.status);
    }
    
    if (filters.dateFrom) {
      baseQuery += ` AND s.created_at >= $${++paramIndex}`;
      params.push(filters.dateFrom);
    }
    
    if (filters.dateTo) {
      baseQuery += ` AND s.created_at <= $${++paramIndex}`;
      params.push(filters.dateTo);
    }
    
    if (filters.search) {
      baseQuery += ` AND to_tsvector('portuguese', s.title || ' ' || s.description) @@ plainto_tsquery('portuguese', $${++paramIndex})`;
      params.push(filters.search);
    }
    
    if (filters.costCenterIds?.length) {
      baseQuery += ` AND s.cost_center_id = ANY($${++paramIndex})`;
      params.push(filters.costCenterIds);
    }
    
    // Authorization filter
    baseQuery += ` AND s.requester_id = $${++paramIndex}`;
    params.push(userId);
    
    // Count query (use EXPLAIN to verify it uses index)
    const countQuery = `SELECT COUNT(*) as total ${baseQuery}`;
    const [{ total }] = await this.database.query(countQuery, params);
    
    // Data query with pagination
    const sortColumn = this.getSafeSortColumn(pagination.sort);
    const sortOrder = pagination.order === 'desc' ? 'DESC' : 'ASC';
    
    const dataQuery = `
      SELECT 
        s.id, s.code, s.title, s.status, s.total_value, s.created_at,
        u.full_name as requester_name,
        cc.name as cost_center_name,
        (SELECT COUNT(*) FROM solicitation_items si WHERE si.solicitation_id = s.id) as items_count
      ${baseQuery}
      ORDER BY s.${sortColumn} ${sortOrder}
      LIMIT $${++paramIndex} OFFSET $${++paramIndex}
    `;
    
    params.push(pagination.limit + 1); // Fetch one extra to check hasMore
    params.push((pagination.page - 1) * pagination.limit);
    
    const data = await this.database.query(dataQuery, params);
    
    // Check if there are more results
    const hasMore = data.length > pagination.limit;
    if (hasMore) {
      data.pop(); // Remove extra item
    }
    
    return { data, total: parseInt(total), hasMore };
  }
  
  private getSafeSortColumn(sort?: string): string {
    const allowedColumns = {
      'created_at': 'created_at',
      'updated_at': 'updated_at',
      'total_value': 'total_value',
      'status': 'status',
      'title': 'title'
    };
    
    return allowedColumns[sort] || 'created_at';
  }
}
```

## 5. BACKGROUND JOBS & QUEUE OPTIMIZATION

### Queue Configuration
```typescript
import Bull from 'bullmq';
import { Redis } from 'ioredis';

const redisConnection = new Redis({
  host: process.env.REDIS_HOST,
  port: parseInt(process.env.REDIS_PORT || '6379'),
  maxRetriesPerRequest: 3,
});

// Queue configurations by priority
const queueConfigs = {
  critical: {
    defaultJobOptions: {
      attempts: 5,
      backoff: { type: 'exponential', delay: 5000 },
      removeOnComplete: 100,
      removeOnFail: 50
    }
  },
  normal: {
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 10000 },
      removeOnComplete: 50,
      removeOnFail: 20
    }
  },
  low: {
    defaultJobOptions: {
      attempts: 2,
      backoff: { type: 'fixed', delay: 30000 },
      removeOnComplete: 20,
      removeOnFail: 10
    }
  }
};

// Notification queue (high volume)
const notificationQueue = new Bull.Queue('notifications', {
  connection: redisConnection,
  ...queueConfigs.normal
});

// Report generation queue (CPU intensive)
const reportQueue = new Bull.Queue('reports', {
  connection: redisConnection,
  ...queueConfigs.low
});

// Workflow queue (business critical)
const workflowQueue = new Bull.Queue('workflow', {
  connection: redisConnection,
  ...queueConfigs.critical
});

// Workers with concurrency control
const notificationWorker = new Bull.Worker('notifications', async (job) => {
  await processNotification(job.data);
}, {
  connection: redisConnection,
  concurrency: 10, // Process 10 notifications concurrently
  limiter: {
    max: 100,     // Max 100 jobs
    duration: 60000 // per minute
  }
});

const reportWorker = new Bull.Worker('reports', async (job) => {
  await processReport(job.data);
}, {
  connection: redisConnection,
  concurrency: 2, // CPU intensive - limit concurrency
  limiter: {
    max: 10,
    duration: 60000
  }
});
```

## 6. MONITORING E ALERTAS

### Performance Metrics
```typescript
import prometheus from 'prom-client';

// Custom metrics
const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10]
});

const cacheHitRate = new prometheus.Gauge({
  name: 'cache_hit_rate',
  help: 'Cache hit rate percentage',
  labelNames: ['cache_type']
});

const dbConnectionPoolUsage = new prometheus.Gauge({
  name: 'db_connection_pool_usage',
  help: 'Database connection pool usage',
  labelNames: ['pool_name']
});

// Middleware to collect metrics
const metricsMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    
    httpRequestDuration
      .labels(req.method, req.route?.path || req.path, res.statusCode.toString())
      .observe(duration);
  });
  
  next();
};

// Health check endpoint
app.get('/health', async (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    checks: {}
  };
  
  try {
    // Database health
    const dbStart = Date.now();
    await database.query('SELECT 1');
    health.checks.database = {
      status: 'healthy',
      responseTime: Date.now() - dbStart
    };
  } catch (error) {
    health.status = 'unhealthy';
    health.checks.database = {
      status: 'unhealthy',
      error: error.message
    };
  }
  
  try {
    // Redis health
    const redisStart = Date.now();
    await cacheService.redis.ping();
    health.checks.cache = {
      status: 'healthy',
      responseTime: Date.now() - redisStart
    };
  } catch (error) {
    health.status = 'unhealthy';
    health.checks.cache = {
      status: 'unhealthy',
      error: error.message
    };
  }
  
  res.status(health.status === 'healthy' ? 200 : 503).json(health);
});

// Metrics endpoint for Prometheus
app.get('/metrics', async (req, res) => {
  // Update custom metrics
  cacheHitRate.set({ cache_type: 'api' }, await getCacheHitRate('api'));
  cacheHitRate.set({ cache_type: 'database' }, await getCacheHitRate('database'));
  
  dbConnectionPoolUsage.set({ pool_name: 'main' }, pool.totalCount / pool.options.max);
  
  res.set('Content-Type', prometheus.register.contentType);
  res.end(await prometheus.register.metrics());
});
```

Esta arquitetura de performance garante que o sistema seja responsivo e escalável, mesmo com alto volume de transações.