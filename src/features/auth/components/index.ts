// Auth Provider
export { AuthProvider, useAuthContext, AuthContext } from './AuthProvider'

// Route Protection
export { 
  ProtectedRoute,
  withProtection,
  useRouteAccess,
  AuthenticatedRoute,
  AdminRoute,
  BuyerRoute,
  ApproverRoute,
  PublicRoute
} from './ProtectedRoute'

// Auth Redirects
export {
  AuthRedirect,
  SaveIntendedPath,
  PermissionRedirect,
  RoleRedirect,
  FirstVisitRedirect,
  useAuthRedirect,
  saveIntendedPath,
  getIntendedPath,
  clearIntendedPath,
  isAuthPage,
  recordLoginAttempt,
  getLoginAttempts,
  clearLoginAttempts,
  hasTooManyAttempts,
  getTimeUntilNextAttempt,
  formatTimeRemaining
} from './AuthRedirect'

// Types relacionados aos componentes
export type { RouteProtectionConfig } from './ProtectedRoute'