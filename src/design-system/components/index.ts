/**
 * Design System Components - Index
 * Exportação centralizada de todos os componentes do design system
 */

// ===== FOUNDATIONAL COMPONENTS =====

// Button
export { default as Button, buttonVariants } from './Button'
export type { ButtonProps } from './Button'

// Card
export { 
  default as Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter, 
  CardActions,
  cardVariants 
} from './Card'
export type { 
  CardProps, 
  CardHeaderProps, 
  CardTitleProps, 
  CardDescriptionProps, 
  CardContentProps, 
  CardFooterProps, 
  CardActionsProps 
} from './Card'

// ===== DATA DISPLAY COMPONENTS =====

// KPI Card
export { 
  default as KPICard, 
  KPIGrid,
  kpiVariants 
} from './KPICard'
export type { 
  KPICardProps, 
  KPIGridProps, 
  TrendDirection, 
  KPIStatus, 
  KPITrend, 
  KPITarget 
} from './KPICard'

// Data Table
export { 
  default as DataTable,
  tableVariants 
} from './DataTable'
export type {
  DataTableProps,
  TableColumn,
  TableAction,
  TableSelection,
  TablePagination,
  TableSort,
  TableFilter,
} from './DataTable'

// ===== DESIGN TOKENS =====

// Foundations
export { foundations } from '../tokens/foundations'

// Semantic Tokens
export { semanticTokens } from '../tokens/semantic-tokens'

// Buyer Theme
export { 
  buyerTheme,
  buyerColors,
  buyerGradients,
  buyerTypography,
  buyerSpacing,
  buyerBorderRadius,
  buyerElevation,
  buyerLayout,
  buyerAnimations,
  buyerComponents
} from '../tokens/buyer-theme'

// ===== UTILITIES =====

// Re-export utility function for className merging
export { cn } from '@/lib/utils'

// ===== TYPE DEFINITIONS =====

/**
 * Common props for all design system components
 */
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

/**
 * Props for interactive components
 */
export interface InteractiveComponentProps extends BaseComponentProps {
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
}

/**
 * Props for form components
 */
export interface FormComponentProps extends InteractiveComponentProps {
  name?: string
  value?: any
  onChange?: (value: any) => void
  onBlur?: () => void
  error?: string
  required?: boolean
}

/**
 * Common size variants used across components
 */
export type CommonSize = 'sm' | 'md' | 'lg' | 'xl'

/**
 * Common color variants used across components
 */
export type CommonVariant = 
  | 'default' 
  | 'primary' 
  | 'secondary' 
  | 'success' 
  | 'warning' 
  | 'error' 
  | 'info'

/**
 * Animation presets available in the design system
 */
export type AnimationPreset = 
  | 'fade-in' 
  | 'slide-in' 
  | 'scale-in' 
  | 'bounce' 
  | 'pulse'

// ===== COMPONENT COLLECTIONS =====

/**
 * All foundational components that serve as building blocks
 */
export const FoundationalComponents = {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardActions,
}

/**
 * All data display components for showing information
 */
export const DataDisplayComponents = {
  KPICard,
  KPIGrid,
  DataTable,
}

/**
 * All available design tokens organized by category
 */
export const DesignTokens = {
  foundations,
  semanticTokens,
  buyerTheme,
  colors: buyerColors,
  typography: buyerTypography,
  spacing: buyerSpacing,
  elevation: buyerElevation,
  animations: buyerAnimations,
}

/**
 * Complete design system export
 */
export const DesignSystem = {
  ...FoundationalComponents,
  ...DataDisplayComponents,
  tokens: DesignTokens,
}

// ===== DEFAULT EXPORT =====

export default DesignSystem