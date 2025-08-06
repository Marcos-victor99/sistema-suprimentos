// Custom hooks principais
export { useAuth } from './useAuth'
export { usePermissions } from './usePermissions'

// Hooks para queries autenticadas
export { 
  useAuthQuery,
  useCurrentUserQuery,
  useUserProfileQuery,
  useUserStatsQuery,
  useUserSettingsQuery,
  usePermissionQuery
} from './useAuthQuery'

// Hooks para mutations autenticadas
export {
  useAuthMutation,
  useUpdateProfileMutation,
  useChangePasswordMutation,
  useUpdateUserSettingsMutation,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeactivateUserMutation,
  useReactivateUserMutation,
  useSimpleAuthMutation
} from './useAuthMutation'

// Types
export type { UseAuthReturn, AuthStatus, AuthPermissions } from './useAuth'
export type { UsePermissionsReturn, SolicitationPermissions, ApprovalPermissions, ContextualPermissions } from './usePermissions'
export type { AuthQueryResult, AuthQueryConfig_ } from './useAuthQuery'
export type { AuthMutationResult, AuthMutationConfig_ } from './useAuthMutation'