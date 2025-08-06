// Middleware principal
export {
  AuthMiddlewareManager,
  authMiddlewareManager,
  createCustomMiddleware
} from './AuthMiddleware'

// Middleware pré-definidos
export {
  activeUserMiddleware,
  costCenterMiddleware,
  businessHoursMiddleware,
  moduleAccessMiddleware,
  rateLimitMiddleware,
  profileCompletionMiddleware,
  pendingChangesMiddleware,
  concurrentSessionMiddleware,
  ipWhitelistMiddleware,
  mfaRequiredMiddleware,
  commonMiddleware
} from './AuthMiddleware'

// Types
export type { AuthMiddleware } from './AuthMiddleware'