/**
 * Design Tokens - Tema Corporativo Avançado (Compradores)
 * Sistema de design profissional com tokens semânticos
 * Foco na produtividade, acessibilidade e experiência premium
 */

import { foundations } from './foundations'
import { semanticTokens } from './semantic-tokens'

const { colors: globalColors, typography, spacing, borderRadius, elevation, animation, layout } = foundations
const { brand, ui, text, interactive, components } = semanticTokens

// ===== BUYER-SPECIFIC THEME TOKENS =====

/**
 * Buyer Theme Colors
 * Paleta específica para o contexto de compradores
 */
export const buyerColors = {
  // Cores da marca - derivadas dos tokens semânticos
  brand: {
    primary: brand.primary,
    secondary: brand.secondary,
  },

  // Cores de UI - contextualizadas para compradores
  ui: {
    ...ui,
    // Sobrescrever cores específicas para o contexto de compras
    background: {
      ...ui.background,
      dashboard: globalColors.neutral[50],    // Fundo principal do dashboard
      sidebar: globalColors.blue[900],        // Sidebar escura profissional
      header: globalColors.neutral[0],        // Header branco limpo
      card: globalColors.neutral[0],          // Cards brancos
      table: globalColors.neutral[0],         // Tabelas brancas
      tableHeader: globalColors.neutral[50],  // Cabeçalho de tabela
      tableStripe: globalColors.neutral[25],  // Listras de tabela
    },
    
    surface: {
      ...ui.surface,
      kpi: globalColors.neutral[0],           // Cards de KPI
      chart: globalColors.neutral[0],         // Fundo de gráficos
      widget: globalColors.neutral[0],        // Widgets
    },
  },

  // Cores de texto - hierarquia específica
  text: {
    ...text,
    // Textos específicos do dashboard
    kpiValue: globalColors.blue[800],         // Valores de KPI
    kpiLabel: globalColors.neutral[600],      // Labels de KPI
    tableHeader: globalColors.neutral[700],   // Cabeçalhos de tabela
    tableCell: globalColors.neutral[800],     // Células de tabela
    sidebarLabel: globalColors.neutral[300],  // Labels da sidebar
    sidebarActive: globalColors.neutral[0],   // Item ativo da sidebar
  },

  // Cores interativas - estados específicos
  interactive: {
    ...interactive,
    // Botões específicos para compras
    purchase: {
      default: globalColors.semantic.success[600],
      hover: globalColors.semantic.success[700],
      active: globalColors.semantic.success[800],
      disabled: globalColors.neutral[300],
    },
    
    approve: {
      default: globalColors.semantic.success[600],
      hover: globalColors.semantic.success[700],
      active: globalColors.semantic.success[800],
      disabled: globalColors.neutral[300],
    },
    
    reject: {
      default: globalColors.semantic.error[600],
      hover: globalColors.semantic.error[700],
      active: globalColors.semantic.error[800],
      disabled: globalColors.neutral[300],
    },
    
    pending: {
      default: globalColors.semantic.warning[600],
      hover: globalColors.semantic.warning[700],
      active: globalColors.semantic.warning[800],
      disabled: globalColors.neutral[300],
    },
  },

  // Status específicos para processo de compras
  status: {
    draft: {
      background: globalColors.neutral[100],
      color: globalColors.neutral[700],
      border: globalColors.neutral[300],
    },
    pending: {
      background: globalColors.semantic.warning[100],
      color: globalColors.semantic.warning[700],
      border: globalColors.semantic.warning[300],
    },
    inReview: {
      background: globalColors.semantic.info[100],
      color: globalColors.semantic.info[700],
      border: globalColors.semantic.info[300],
    },
    approved: {
      background: globalColors.semantic.success[100],
      color: globalColors.semantic.success[700],
      border: globalColors.semantic.success[300],
    },
    rejected: {
      background: globalColors.semantic.error[100],
      color: globalColors.semantic.error[700],
      border: globalColors.semantic.error[300],
    },
    completed: {
      background: globalColors.neutral[100],
      color: globalColors.neutral[700],
      border: globalColors.neutral[300],
    },
    cancelled: {
      background: globalColors.neutral[100],
      color: globalColors.neutral[500],
      border: globalColors.neutral[200],
    },
  },

  // Prioridades
  priority: {
    low: {
      background: globalColors.neutral[100],
      color: globalColors.neutral[600],
      border: globalColors.neutral[300],
    },
    medium: {
      background: globalColors.semantic.warning[100],
      color: globalColors.semantic.warning[600],
      border: globalColors.semantic.warning[300],
    },
    high: {
      background: globalColors.semantic.error[100],
      color: globalColors.semantic.error[600],
      border: globalColors.semantic.error[300],
    },
    urgent: {
      background: globalColors.semantic.error[200],
      color: globalColors.semantic.error[800],
      border: globalColors.semantic.error[400],
    },
  },
} as const

/**
 * Buyer Gradients
 * Gradientes sutis para elementos corporativos
 */
export const buyerGradients = {
  // Gradientes de fundo
  header: `linear-gradient(135deg, ${globalColors.neutral[0]} 0%, ${globalColors.neutral[50]} 100%)`,
  sidebar: `linear-gradient(180deg, ${globalColors.blue[900]} 0%, ${globalColors.blue[950]} 100%)`,
  dashboard: `linear-gradient(135deg, ${globalColors.neutral[50]} 0%, ${globalColors.neutral[100]} 100%)`,
  
  // Gradientes de componentes
  card: `linear-gradient(145deg, ${globalColors.neutral[0]} 0%, ${globalColors.neutral[50]} 100%)`,
  cardHover: `linear-gradient(145deg, ${globalColors.neutral[0]} 0%, ${globalColors.neutral[25]} 100%)`,
  
  // Gradientes de botões
  primary: `linear-gradient(135deg, ${globalColors.indigo[600]} 0%, ${globalColors.indigo[700]} 100%)`,
  secondary: `linear-gradient(135deg, ${globalColors.neutral[100]} 0%, ${globalColors.neutral[200]} 100%)`,
  success: `linear-gradient(135deg, ${globalColors.semantic.success[600]} 0%, ${globalColors.semantic.success[700]} 100%)`,
  warning: `linear-gradient(135deg, ${globalColors.semantic.warning[600]} 0%, ${globalColors.semantic.warning[700]} 100%)`,
  error: `linear-gradient(135deg, ${globalColors.semantic.error[600]} 0%, ${globalColors.semantic.error[700]} 100%)`,
  
  // Gradientes funcionais
  kpiCard: `linear-gradient(135deg, ${globalColors.neutral[0]} 0%, ${globalColors.indigo[25]} 100%)`,
  chartBackground: `linear-gradient(180deg, ${globalColors.neutral[0]} 0%, ${globalColors.neutral[25]} 100%)`,
  
  // Overlays
  overlay: 'linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.3) 100%)',
  modalOverlay: 'linear-gradient(0deg, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.6) 100%)',
} as const

/**
 * Buyer Typography
 * Sistema tipográfico específico para alta densidade de informação
 */
export const buyerTypography = {
  // Famílias de fonte - usando tokens base
  fontFamily: typography.fontFamily,
  
  // Tamanhos - hierarquia específica para dashboards
  fontSize: {
    // Micro textos
    '2xs': typography.fontSize['2xs'],
    xs: typography.fontSize.xs,
    
    // Textos base
    sm: typography.fontSize.sm,
    base: typography.fontSize.base,
    lg: typography.fontSize.lg,
    
    // Títulos
    xl: typography.fontSize.xl,
    '2xl': typography.fontSize['2xl'],
    '3xl': typography.fontSize['3xl'],
    '4xl': typography.fontSize['4xl'],
    
    // Displays
    '5xl': typography.fontSize['5xl'],
    '6xl': typography.fontSize['6xl'],
  },
  
  // Pesos - simplificados para corporativo
  fontWeight: {
    normal: typography.fontWeight.normal,
    medium: typography.fontWeight.medium,
    semibold: typography.fontWeight.semibold,
    bold: typography.fontWeight.bold,
  },
  
  // Line heights - otimizados para legibilidade
  lineHeight: {
    none: typography.lineHeight.none,
    tight: typography.lineHeight.tight,
    normal: typography.lineHeight.normal,
    relaxed: typography.lineHeight.relaxed,
  },
  
  // Hierarquia semântica para dashboard
  semantic: {
    // Displays e títulos principais
    displayLarge: {
      fontSize: typography.fontSize['4xl'][0],
      lineHeight: typography.fontSize['4xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.tight,
    },
    
    displayMedium: {
      fontSize: typography.fontSize['3xl'][0],
      lineHeight: typography.fontSize['3xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    // Títulos de seção
    heading1: {
      fontSize: typography.fontSize['2xl'][0],
      lineHeight: typography.fontSize['2xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    heading2: {
      fontSize: typography.fontSize.xl[0],
      lineHeight: typography.fontSize.xl[1].lineHeight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    heading3: {
      fontSize: typography.fontSize.lg[0],
      lineHeight: typography.fontSize.lg[1].lineHeight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    // Corpo de texto
    bodyLarge: {
      fontSize: typography.fontSize.base[0],
      lineHeight: typography.fontSize.base[1].lineHeight,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    bodyMedium: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.fontSize.sm[1].lineHeight,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    bodySmall: {
      fontSize: typography.fontSize.xs[0],
      lineHeight: typography.fontSize.xs[1].lineHeight,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    // Labels e anotações
    labelLarge: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.fontSize.sm[1].lineHeight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.wide,
    },
    
    labelMedium: {
      fontSize: typography.fontSize.xs[0],
      lineHeight: typography.fontSize.xs[1].lineHeight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.wide,
    },
    
    labelSmall: {
      fontSize: typography.fontSize['2xs'][0],
      lineHeight: typography.fontSize['2xs'][1].lineHeight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.wider,
    },
    
    // Específicos para componentes
    kpiValue: {
      fontSize: typography.fontSize['2xl'][0],
      lineHeight: typography.lineHeight.tight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.tight,
    },
    
    kpiLabel: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.lineHeight.normal,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    tableHeader: {
      fontSize: typography.fontSize.xs[0],
      lineHeight: typography.lineHeight.tight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.wide,
      textTransform: 'uppercase' as const,
    },
    
    tableCell: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.lineHeight.normal,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    sidebarLabel: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.lineHeight.tight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.normal,
    },
    
    buttonText: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.lineHeight.none,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.normal,
    },
  },
} as const

/**
 * Buyer Spacing
 * Sistema de espaçamento otimizado para alta densidade
 */
export const buyerSpacing = {
  // Baseado nos tokens foundation com otimizações para dashboard
  ...spacing,
  
  // Espaçamentos específicos para componentes
  component: {
    // Padding interno
    button: {
      sm: spacing[2],      // 8px
      md: spacing[3],      // 12px
      lg: spacing[4],      // 16px
    },
    input: {
      x: spacing[3],       // 12px horizontal
      y: spacing[2],       // 8px vertical
    },
    card: {
      sm: spacing[4],      // 16px
      md: spacing[6],      // 24px
      lg: spacing[8],      // 32px
    },
    
    // Gaps entre elementos
    stack: {
      xs: spacing[1],      // 4px
      sm: spacing[2],      // 8px
      md: spacing[4],      // 16px
      lg: spacing[6],      // 24px
    },
    
    // Layout específicos
    sidebar: {
      padding: spacing[4],     // 16px
      itemGap: spacing[1],     // 4px
      groupGap: spacing[6],    // 24px
    },
    
    table: {
      cellPadding: spacing[3], // 12px
      headerPadding: spacing[2], // 8px
    },
  },
} as const

/**
 * Buyer Border Radius
 */
export const buyerBorderRadius = {
  ...borderRadius,
  
  // Arredondamentos específicos
  component: {
    button: borderRadius.md,     // 6px
    input: borderRadius.md,      // 6px
    card: borderRadius.lg,       // 8px
    badge: borderRadius.full,    // 9999px
    kpi: borderRadius.xl,        // 12px
    modal: borderRadius['2xl'],  // 16px
  },
} as const

/**
 * Buyer Elevation
 */
export const buyerElevation = {
  ...elevation,
  
  // Sombras específicas para componentes
  component: {
    card: elevation.sm,
    cardHover: elevation.md,
    cardPressed: elevation.xs,
    
    modal: elevation.xl,
    dropdown: elevation.lg,
    tooltip: elevation.md,
    
    kpi: elevation.sm,
    kpiHover: elevation.md,
    
    button: elevation.xs,
    buttonHover: elevation.sm,
  },
  
  // Focus rings específicos
  focus: {
    primary: elevation.focus,
    error: elevation.error,
    warning: elevation.warning,
    success: elevation.success,
  },
} as const

/**
 * Buyer Layout
 * Definições de layout específicas para o contexto de compradores
 */
export const buyerLayout = {
  // Sistema de grid base
  grid: layout.grid,
  breakpoints: layout.breakpoints,
  container: layout.container,
  zIndex: layout.zIndex,
  
  // Layout específicos do dashboard
  dashboard: {
    // Sidebar
    sidebar: {
      width: '280px',           // Largura expandida
      widthCollapsed: '72px',   // Largura colapsada
      backgroundColor: buyerColors.ui.background.sidebar,
      borderColor: buyerColors.ui.border.primary,
    },
    
    // Header
    header: {
      height: '72px',           // Altura otimizada
      backgroundColor: buyerColors.ui.background.header,
      borderColor: buyerColors.ui.border.primary,
      boxShadow: elevation.sm,
    },
    
    // Content area
    content: {
      maxWidth: layout.container.maxWidth['2xl'], // 1400px
      padding: spacing[8],      // 32px
      gap: spacing[8],          // 32px entre seções
    },
    
    // Cards e widgets
    card: {
      minHeight: '120px',
      padding: spacing[6],      // 24px
      gap: spacing[4],          // 16px
    },
    
    kpi: {
      minHeight: '140px',
      padding: spacing[6],      // 24px
      gap: spacing[3],          // 12px
    },
    
    // Tabelas
    table: {
      headerHeight: '48px',
      rowHeight: '56px',
      padding: spacing[3],      // 12px
    },
  },
} as const

/**
 * Buyer Animations
 * Animações otimizadas para produtividade
 */
export const buyerAnimations = {
  ...animation,
  
  // Durações específicas para componentes
  component: {
    button: animation.duration.fast,      // 150ms
    hover: animation.duration.fast,       // 150ms
    focus: animation.duration.fastest,    // 100ms
    modal: animation.duration.normal,     // 200ms
    sidebar: animation.duration.normal,   // 200ms
    tooltip: animation.duration.fast,     // 150ms
  },
  
  // Transições específicas
  transition: {
    smooth: `all ${animation.duration.normal} ${animation.timingFunction.easeInOut}`,
    fast: `all ${animation.duration.fast} ${animation.timingFunction.easeOut}`,
    colors: `color ${animation.duration.fast} ${animation.timingFunction.easeOut}, background-color ${animation.duration.fast} ${animation.timingFunction.easeOut}`,
    transform: `transform ${animation.duration.fast} ${animation.timingFunction.easeOut}`,
  },
} as const

/**
 * Buyer Components
 * Tokens completos para componentes específicos
 */
export const buyerComponents = {
  // Derivados dos tokens semânticos com otimizações específicas
  ...components,
  
  // Componentes específicos do dashboard
  dashboard: {
    kpi: {
      default: {
        backgroundColor: buyerColors.ui.surface.kpi,
        borderColor: buyerColors.ui.border.primary,
        borderRadius: buyerBorderRadius.component.kpi,
        boxShadow: buyerElevation.component.kpi,
        padding: buyerSpacing.component.card.md,
        
        hover: {
          boxShadow: buyerElevation.component.kpiHover,
          transform: 'translateY(-1px)',
        },
      },
      
      value: {
        ...buyerTypography.semantic.kpiValue,
        color: buyerColors.text.kpiValue,
      },
      
      label: {
        ...buyerTypography.semantic.kpiLabel,
        color: buyerColors.text.kpiLabel,
      },
    },
    
    table: {
      container: {
        backgroundColor: buyerColors.ui.background.table,
        borderColor: buyerColors.ui.border.primary,
        borderRadius: buyerBorderRadius.component.card,
        boxShadow: buyerElevation.component.card,
        overflow: 'hidden',
      },
      
      header: {
        ...buyerTypography.semantic.tableHeader,
        backgroundColor: buyerColors.ui.background.tableHeader,
        color: buyerColors.text.tableHeader,
        borderColor: buyerColors.ui.border.primary,
        padding: `${buyerSpacing.component.table.headerPadding} ${buyerSpacing.component.table.cellPadding}`,
      },
      
      cell: {
        ...buyerTypography.semantic.tableCell,
        color: buyerColors.text.tableCell,
        padding: `${buyerSpacing.component.table.cellPadding} ${buyerSpacing.component.table.cellPadding}`,
        borderColor: buyerColors.ui.border.primary,
      },
      
      row: {
        hover: {
          backgroundColor: buyerColors.ui.background.hover,
        },
        
        selected: {
          backgroundColor: buyerColors.ui.background.selected,
        },
      },
    },
    
    sidebar: {
      container: {
        backgroundColor: buyerColors.ui.background.sidebar,
        borderColor: buyerColors.ui.border.primary,
        width: buyerLayout.dashboard.sidebar.width,
      },
      
      item: {
        default: {
          ...buyerTypography.semantic.sidebarLabel,
          color: buyerColors.text.sidebarLabel,
          padding: `${buyerSpacing.component.stack.sm} ${buyerSpacing.component.sidebar.padding}`,
          borderRadius: buyerBorderRadius.md,
          transition: buyerAnimations.transition.smooth,
        },
        
        hover: {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          color: buyerColors.text.sidebarActive,
        },
        
        active: {
          backgroundColor: buyerColors.brand.primary[500],
          color: buyerColors.text.sidebarActive,
          fontWeight: buyerTypography.fontWeight.semibold,
        },
      },
      
      group: {
        gap: buyerSpacing.component.sidebar.groupGap,
        padding: buyerSpacing.component.sidebar.padding,
      },
    },
    
    header: {
      container: {
        backgroundColor: buyerColors.ui.background.header,
        borderColor: buyerColors.ui.border.primary,
        height: buyerLayout.dashboard.header.height,
        boxShadow: buyerElevation.component.card,
        padding: `0 ${buyerSpacing.component.card.md}`,
      },
      
      breadcrumb: {
        ...buyerTypography.semantic.bodyMedium,
        color: buyerColors.text.secondary,
      },
      
      title: {
        ...buyerTypography.semantic.heading2,
        color: buyerColors.text.primary,
      },
    },
  },
} as const

/**
 * Complete Buyer Theme
 * Tema completo consolidado com todos os tokens
 */
export const buyerTheme = {
  // Design tokens base
  colors: buyerColors,
  gradients: buyerGradients,
  typography: buyerTypography,
  spacing: buyerSpacing,
  borderRadius: buyerBorderRadius,
  elevation: buyerElevation,
  layout: buyerLayout,
  animations: buyerAnimations,
  components: buyerComponents,
  
  // Utilitários para uso em componentes
  utils: {
    // Helper para criar variantes de cor
    createColorVariant: (baseColor: string, opacity = 1) => {
      return opacity === 1 ? baseColor : `${baseColor}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`
    },
    
    // Helper para criar transições
    createTransition: (properties: string[], duration = animation.duration.normal) => {
      return properties.map(prop => `${prop} ${duration} ${animation.timingFunction.easeInOut}`).join(', ')
    },
    
    // Helper para calcular contraste
    getContrastColor: (background: 'light' | 'dark') => {
      return background === 'light' ? buyerColors.text.primary : buyerColors.text.inverse
    },
  },
} as const

// Export individual modules for tree-shaking
export {
  foundations,
  semanticTokens,
}

export default buyerTheme