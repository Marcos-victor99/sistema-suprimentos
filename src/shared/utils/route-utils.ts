/**
 * Route Utilities - Funções utilitárias de roteamento
 * Separadas para evitar dependências circulares
 */

// Helper para verificar se uma rota é pública
export function isPublicRoute(pathname: string): boolean {
  const publicRoutes = [
    '/',
    '/solicitar',
    '/rastrear',
    '/sobre',
    '/contato',
    '/ajuda',
    '/faq',
    '/privacidade',
    '/termos',
    '/home',
    '/nova-solicitacao',
    '/acompanhar'
  ]
  
  // Verificar rotas exatas
  if (publicRoutes.includes(pathname)) {
    return true
  }
  
  // Verificar rotas com parâmetros
  if (pathname.startsWith('/solicitar/')) return true
  if (pathname.startsWith('/rastrear/')) return true
  
  return false
}

// Helper para verificar se uma rota é de comprador
export function isBuyerRoute(pathname: string): boolean {
  return pathname.startsWith('/compradores') || pathname === '/login/comprador' || pathname === '/login'
}

// Helper para verificar se uma rota requer autenticação de comprador
export function requiresBuyerAuth(pathname: string): boolean {
  return pathname.startsWith('/compradores')
}

// Helper para verificar se uma rota requer privilégios de admin
export function requiresAdminAuth(pathname: string): boolean {
  return pathname.startsWith('/compradores/admin')
}

// Obter tipo de área atual
export function getCurrentAreaType(pathname: string): 'public' | 'buyer' | 'unknown' {
  if (isBuyerRoute(pathname)) return 'buyer'
  if (isPublicRoute(pathname)) return 'public'
  return 'unknown'
}

// Obter URL base para área atual
export function getAreaBaseUrl(areaType: 'public' | 'buyer'): string {
  switch (areaType) {
    case 'public':
      return '/'
    case 'buyer':
      return '/compradores/dashboard'
    default:
      return '/'
  }
}

// Navegação programática com detecção de área
export function navigateToArea(areaType: 'public' | 'buyer') {
  const baseUrl = getAreaBaseUrl(areaType)
  window.location.href = baseUrl
}