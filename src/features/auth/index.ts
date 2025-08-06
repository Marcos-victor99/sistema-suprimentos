// Components
export {
  AuthProvider,
  useAuthContext,
  AuthContext,
  ProtectedRoute,
  withProtection,
  useRouteAccess,
  AuthenticatedRoute,
  AdminRoute,
  BuyerRoute,
  ApproverRoute,
  PublicRoute,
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
} from './components'

// Services
export { AuthService, PermissionService } from './services'

// Middleware
export {
  AuthMiddlewareManager,
  authMiddlewareManager,
  createCustomMiddleware,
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
} from './middleware'

// Hooks
export {
  useAuth,
  usePermissions,
  useAuthQuery,
  useCurrentUserQuery,
  useUserProfileQuery,
  useUserStatsQuery,
  useUserSettingsQuery,
  usePermissionQuery,
  useAuthMutation,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useUpdateUserSettingsMutation,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeactivateUserMutation,
  useReactivateUserMutation,
  useSimpleAuthMutation
} from './hooks'

// Types
export type {
  AuthState,
  AuthContextValue,
  AuthResult,
  CreateUserData,
  UpdateProfileData,
  LoginCredentials,
  SignupCredentials,
  ResetPasswordData,
  UpdatePasswordData,
  AuthEvent,
  AuthEventType,
  AuthConfig,
  AuthMiddleware,
  AuthProviderProps,
  UseAuthOptions,
  UsePermissionsOptions,
  AuthQueryKeys,
  ValidationResult,
  AuthValidation,
} from './types'

// Hook types
export type {
  UseAuthReturn,
  AuthStatus,
  AuthPermissions,
  UsePermissionsReturn,
  SolicitationPermissions,
  ApprovalPermissions,
  ContextualPermissions,
  AuthQueryResult,
  AuthQueryConfig_,
  AuthMutationResult,
  AuthMutationConfig_
} from './hooks'

// Component types
export type { RouteProtectionConfig } from './components'

// Middleware types
export type { AuthMiddleware } from './middleware'

export {
  AuthError,
  DatabaseError,
  SessionError,
  PermissionError,
  AUTH_STORAGE_KEYS,
  AUTH_TIMEOUTS,
} from './types'