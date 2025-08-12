/**
 * Semantic Design Tokens
 * Tokens que definem o significado e contexto dos elementos de UI
 */

import { foundations } from './foundations'

const { colors, typography, spacing, borderRadius, elevation, animation } = foundations

// ===== SEMANTIC COLOR TOKENS =====

/**
 * Brand Colors
 * Cores da marca e identidade visual
 */
export const brandColors = {
  primary: {
    50: colors.indigo[50],
    100: colors.indigo[100],
    200: colors.indigo[200],
    300: colors.indigo[300],
    400: colors.indigo[400],
    500: colors.indigo[600],     // Cor primária principal
    600: colors.indigo[700],
    700: colors.indigo[800],
    800: colors.indigo[900],
    900: colors.indigo[950],
    
    // Variações de estado
    hover: colors.indigo[700],
    active: colors.indigo[800],
    disabled: colors.neutral[300],
    focus: colors.indigo[500],
  },

  secondary: {
    50: colors.blue[50],
    100: colors.blue[100],
    200: colors.blue[200],
    300: colors.blue[300],
    400: colors.blue[400],
    500: colors.blue[500],       // Cor secundária principal
    600: colors.blue[600],
    700: colors.blue[700],
    800: colors.blue[800],
    900: colors.blue[900],
    
    // Variações de estado
    hover: colors.blue[600],
    active: colors.blue[700],
    disabled: colors.neutral[300],
    focus: colors.blue[500],
  },
} as const

/**
 * UI Colors
 * Cores para elementos de interface
 */
export const uiColors = {
  // Backgrounds
  background: {
    primary: colors.neutral[0],      // Branco
    secondary: colors.neutral[50],   // Cinza muito claro
    tertiary: colors.neutral[100],   // Cinza claro
    accent: colors.indigo[50],       // Azul muito claro
    inverse: colors.neutral[900],    // Cinza escuro
    
    // Estados específicos
    disabled: colors.neutral[100],
    hover: colors.neutral[50],
    active: colors.neutral[100],
    selected: colors.indigo[50],
    error: colors.semantic.error[50],
    warning: colors.semantic.warning[50],
    success: colors.semantic.success[50],
    info: colors.semantic.info[50],
  },

  // Surfaces (Cards, modais, etc.)
  surface: {
    primary: colors.neutral[0],      // Branco puro
    secondary: colors.neutral[50],   // Cinza muito claro
    tertiary: colors.neutral[100],   // Cinza claro
    elevated: colors.neutral[0],     // Branco para elevação
    overlay: 'rgba(0, 0, 0, 0.5)',  // Overlay escuro
    
    // Estados
    hover: colors.neutral[50],
    pressed: colors.neutral[100],
    selected: colors.indigo[50],
    disabled: colors.neutral[100],
  },

  // Borders
  border: {
    primary: colors.neutral[200],    // Borda padrão
    secondary: colors.neutral[300],  // Borda mais forte
    accent: colors.indigo[200],      // Borda com cor
    inverse: colors.neutral[700],    // Borda escura
    
    // Estados
    hover: colors.neutral[300],
    focus: colors.indigo[500],
    error: colors.semantic.error[300],
    warning: colors.semantic.warning[300],
    success: colors.semantic.success[300],
    disabled: colors.neutral[200],
  },

  // Dividers
  divider: {
    primary: colors.neutral[200],
    secondary: colors.neutral[100],
    accent: colors.indigo[100],
  },
} as const

/**
 * Text Colors
 * Cores para tipografia e conteúdo textual
 */
export const textColors = {
  // Hierarquia de texto
  primary: colors.neutral[900],      // Preto quase puro
  secondary: colors.neutral[700],    // Cinza escuro
  tertiary: colors.neutral[500],     // Cinza médio
  quaternary: colors.neutral[400],   // Cinza claro
  disabled: colors.neutral[300],     // Cinza muito claro
  inverse: colors.neutral[0],        // Branco
  
  // Texto com cores semânticas
  brand: colors.indigo[600],         // Azul da marca
  accent: colors.indigo[500],        // Azul de destaque
  link: colors.indigo[600],          // Links
  linkHover: colors.indigo[700],     // Links em hover
  linkVisited: colors.indigo[800],   // Links visitados
  
  // Estados funcionais
  error: colors.semantic.error[600],
  warning: colors.semantic.warning[700],
  success: colors.semantic.success[600],
  info: colors.semantic.info[600],
  
  // Texto em backgrounds coloridos
  onPrimary: colors.neutral[0],      // Texto em fundo primário
  onSecondary: colors.neutral[0],    // Texto em fundo secundário
  onError: colors.neutral[0],        // Texto em fundo de erro
  onWarning: colors.neutral[900],    // Texto em fundo de aviso
  onSuccess: colors.neutral[0],      // Texto em fundo de sucesso
  onInfo: colors.neutral[0],         // Texto em fundo de info
} as const

/**
 * Interactive Colors
 * Cores para elementos interativos (botões, links, etc.)
 */
export const interactiveColors = {
  // Estados de interação primários
  primary: {
    default: colors.indigo[600],
    hover: colors.indigo[700],
    active: colors.indigo[800],
    disabled: colors.neutral[300],
    loading: colors.indigo[400],
  },

  // Estados de interação secundários
  secondary: {
    default: 'transparent',
    hover: colors.neutral[100],
    active: colors.neutral[200],
    disabled: colors.neutral[100],
    loading: colors.neutral[200],
  },

  // Estados de interação ghost/subtle
  ghost: {
    default: 'transparent',
    hover: colors.neutral[100],
    active: colors.neutral[200],
    disabled: 'transparent',
    loading: colors.neutral[100],
  },

  // Estados de interação destrutivos
  destructive: {
    default: colors.semantic.error[600],
    hover: colors.semantic.error[700],
    active: colors.semantic.error[800],
    disabled: colors.neutral[300],
    loading: colors.semantic.error[400],
  },

  // Estados de link
  link: {
    default: colors.indigo[600],
    hover: colors.indigo[700],
    active: colors.indigo[800],
    visited: colors.indigo[800],
    disabled: colors.neutral[400],
  },
} as const

// ===== SEMANTIC TYPOGRAPHY TOKENS =====

/**
 * Typography Semantic Scale
 * Hierarquia semântica de tipografia
 */
export const semanticTypography = {
  // Display - Para títulos muito grandes
  display: {
    large: {
      fontSize: typography.fontSize['6xl'][0],
      lineHeight: typography.fontSize['6xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.tight,
    },
    medium: {
      fontSize: typography.fontSize['5xl'][0],
      lineHeight: typography.fontSize['5xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.tight,
    },
    small: {
      fontSize: typography.fontSize['4xl'][0],
      lineHeight: typography.fontSize['4xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.normal,
    },
  },

  // Headings - Para títulos de seção
  heading: {
    h1: {
      fontSize: typography.fontSize['3xl'][0],
      lineHeight: typography.fontSize['3xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.normal,
    },
    h2: {
      fontSize: typography.fontSize['2xl'][0],
      lineHeight: typography.fontSize['2xl'][1].lineHeight,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: typography.letterSpacing.normal,
    },
    h3: {
      fontSize: typography.fontSize.xl[0],
      lineHeight: typography.fontSize.xl[1].lineHeight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.normal,
    },
    h4: {
      fontSize: typography.fontSize.lg[0],
      lineHeight: typography.fontSize.lg[1].lineHeight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.normal,
    },
    h5: {
      fontSize: typography.fontSize.base[0],
      lineHeight: typography.fontSize.base[1].lineHeight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.normal,
    },
    h6: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.fontSize.sm[1].lineHeight,
      fontWeight: typography.fontWeight.semibold,
      letterSpacing: typography.letterSpacing.wide,
    },
  },

  // Body - Para texto de conteúdo
  body: {
    large: {
      fontSize: typography.fontSize.lg[0],
      lineHeight: typography.fontSize.lg[1].lineHeight,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
    medium: {
      fontSize: typography.fontSize.base[0],
      lineHeight: typography.fontSize.base[1].lineHeight,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
    small: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.fontSize.sm[1].lineHeight,
      fontWeight: typography.fontWeight.normal,
      letterSpacing: typography.letterSpacing.normal,
    },
  },

  // Label - Para rótulos e etiquetas
  label: {
    large: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.fontSize.sm[1].lineHeight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.normal,
    },
    medium: {
      fontSize: typography.fontSize.xs[0],
      lineHeight: typography.fontSize.xs[1].lineHeight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.wide,
    },
    small: {
      fontSize: typography.fontSize['2xs'][0],
      lineHeight: typography.fontSize['2xs'][1].lineHeight,
      fontWeight: typography.fontWeight.medium,
      letterSpacing: typography.letterSpacing.wider,
    },
  },

  // Caption - Para texto auxiliar
  caption: {
    fontSize: typography.fontSize.xs[0],
    lineHeight: typography.fontSize.xs[1].lineHeight,
    fontWeight: typography.fontWeight.normal,
    letterSpacing: typography.letterSpacing.normal,
  },

  // Overline - Para texto em maiúscula de categoria
  overline: {
    fontSize: typography.fontSize['2xs'][0],
    lineHeight: typography.fontSize['2xs'][1].lineHeight,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: typography.letterSpacing.widest,
    textTransform: 'uppercase' as const,
  },

  // Code - Para código e texto monospace
  code: {
    inline: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: typography.fontSize.sm[1].lineHeight,
      fontFamily: typography.fontFamily.mono.join(', '),
      fontWeight: typography.fontWeight.normal,
    },
    block: {
      fontSize: typography.fontSize.sm[0],
      lineHeight: '1.6',
      fontFamily: typography.fontFamily.mono.join(', '),
      fontWeight: typography.fontWeight.normal,
    },
  },
} as const

// ===== SEMANTIC SPACING TOKENS =====

/**
 * Component Spacing
 * Espaçamentos semânticos para componentes
 */
export const componentSpacing = {
  // Padding interno de componentes
  padding: {
    none: spacing[0],
    xs: spacing[1],      // 4px
    sm: spacing[2],      // 8px
    md: spacing[3],      // 12px
    lg: spacing[4],      // 16px
    xl: spacing[6],      // 24px
    '2xl': spacing[8],   // 32px
  },

  // Margin entre componentes
  margin: {
    none: spacing[0],
    xs: spacing[2],      // 8px
    sm: spacing[4],      // 16px
    md: spacing[6],      // 24px
    lg: spacing[8],      // 32px
    xl: spacing[12],     // 48px
    '2xl': spacing[16],  // 64px
  },

  // Gap entre elementos
  gap: {
    none: spacing[0],
    xs: spacing[1],      // 4px
    sm: spacing[2],      // 8px
    md: spacing[3],      // 12px
    lg: spacing[4],      // 16px
    xl: spacing[6],      // 24px
    '2xl': spacing[8],   // 32px
  },

  // Componentes específicos
  button: {
    paddingX: spacing[4],  // 16px
    paddingY: spacing[2],  // 8px
    gap: spacing[2],       // 8px entre ícone e texto
  },

  input: {
    paddingX: spacing[3],  // 12px
    paddingY: spacing[2],  // 8px
  },

  card: {
    padding: spacing[6],   // 24px
    gap: spacing[4],       // 16px entre elementos internos
  },

  sidebar: {
    padding: spacing[4],   // 16px
    itemGap: spacing[1],   // 4px entre itens
    groupGap: spacing[6],  // 24px entre grupos
  },

  table: {
    cellPadding: spacing[3], // 12px
    rowGap: spacing[0],      // Sem gap entre linhas
  },
} as const

// ===== SEMANTIC COMPONENT TOKENS =====

/**
 * Component Variants
 * Variações de componentes com tokens semânticos
 */
export const componentTokens = {
  // Button variants
  button: {
    primary: {
      backgroundColor: interactiveColors.primary.default,
      color: textColors.onPrimary,
      borderColor: 'transparent',
      
      hover: {
        backgroundColor: interactiveColors.primary.hover,
        borderColor: 'transparent',
      },
      
      active: {
        backgroundColor: interactiveColors.primary.active,
        borderColor: 'transparent',
      },
      
      disabled: {
        backgroundColor: interactiveColors.primary.disabled,
        color: textColors.disabled,
        borderColor: 'transparent',
      },
    },

    secondary: {
      backgroundColor: 'transparent',
      color: textColors.primary,
      borderColor: uiColors.border.primary,
      
      hover: {
        backgroundColor: interactiveColors.secondary.hover,
        borderColor: uiColors.border.hover,
      },
      
      active: {
        backgroundColor: interactiveColors.secondary.active,
        borderColor: uiColors.border.primary,
      },
      
      disabled: {
        backgroundColor: 'transparent',
        color: textColors.disabled,
        borderColor: uiColors.border.disabled,
      },
    },

    ghost: {
      backgroundColor: 'transparent',
      color: textColors.secondary,
      borderColor: 'transparent',
      
      hover: {
        backgroundColor: interactiveColors.ghost.hover,
        borderColor: 'transparent',
      },
      
      active: {
        backgroundColor: interactiveColors.ghost.active,
        borderColor: 'transparent',
      },
      
      disabled: {
        backgroundColor: 'transparent',
        color: textColors.disabled,
        borderColor: 'transparent',
      },
    },

    destructive: {
      backgroundColor: interactiveColors.destructive.default,
      color: textColors.onError,
      borderColor: 'transparent',
      
      hover: {
        backgroundColor: interactiveColors.destructive.hover,
        borderColor: 'transparent',
      },
      
      active: {
        backgroundColor: interactiveColors.destructive.active,
        borderColor: 'transparent',
      },
      
      disabled: {
        backgroundColor: interactiveColors.destructive.disabled,
        color: textColors.disabled,
        borderColor: 'transparent',
      },
    },
  },

  // Input variants
  input: {
    default: {
      backgroundColor: uiColors.background.primary,
      borderColor: uiColors.border.primary,
      color: textColors.primary,
      placeholderColor: textColors.tertiary,
      
      focus: {
        borderColor: uiColors.border.focus,
        boxShadow: elevation.focus,
      },
      
      error: {
        borderColor: uiColors.border.error,
        boxShadow: elevation.error,
      },
      
      disabled: {
        backgroundColor: uiColors.background.disabled,
        borderColor: uiColors.border.disabled,
        color: textColors.disabled,
      },
    },
  },

  // Card variants
  card: {
    default: {
      backgroundColor: uiColors.surface.primary,
      borderColor: uiColors.border.primary,
      boxShadow: elevation.sm,
      borderRadius: borderRadius.lg,
      
      hover: {
        boxShadow: elevation.md,
      },
    },

    elevated: {
      backgroundColor: uiColors.surface.elevated,
      borderColor: 'transparent',
      boxShadow: elevation.lg,
      borderRadius: borderRadius.xl,
      
      hover: {
        boxShadow: elevation.xl,
      },
    },
  },

  // Badge variants
  badge: {
    default: {
      backgroundColor: uiColors.background.tertiary,
      color: textColors.secondary,
      borderRadius: borderRadius.full,
    },

    primary: {
      backgroundColor: brandColors.primary[100],
      color: brandColors.primary[700],
      borderRadius: borderRadius.full,
    },

    success: {
      backgroundColor: colors.semantic.success[100],
      color: colors.semantic.success[700],
      borderRadius: borderRadius.full,
    },

    warning: {
      backgroundColor: colors.semantic.warning[100],
      color: colors.semantic.warning[700],
      borderRadius: borderRadius.full,
    },

    error: {
      backgroundColor: colors.semantic.error[100],
      color: colors.semantic.error[700],
      borderRadius: borderRadius.full,
    },
  },
} as const

/**
 * Semantic Tokens Collection
 * Exportação centralizada de todos os tokens semânticos
 */
export const semanticTokens = {
  brand: brandColors,
  ui: uiColors,
  text: textColors,
  interactive: interactiveColors,
  typography: semanticTypography,
  spacing: componentSpacing,
  components: componentTokens,
} as const

export default semanticTokens