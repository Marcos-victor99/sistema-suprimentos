/**
 * Design Tokens - Tema Corporativo (Compradores)
 * Paleta profissional com grays e blues sóbrios
 * Foco na produtividade e densidade de informação
 */

// Cores principais - palette corporativa
export const buyerColors = {
  // Primárias - Blues profissionais
  primary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b', // Azul slate profissional
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617'
  },
  
  // Secundárias - Blues para ações
  secondary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#2563eb', // Azul para ações importantes
    600: '#1d4ed8',
    700: '#1e40af',
    800: '#1e3a8a',
    900: '#172554',
    950: '#0f1629'
  },
  
  // Neutras - escala cinza profissional
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a'
  },
  
  // Estado - cores funcionais profissionais
  success: {
    50: '#f0fdf4',
    500: '#059669', // Verde mais sóbrio
    600: '#047857',
    700: '#065f46',
    800: '#064e3b'
  },
  
  warning: {
    50: '#fffbeb',
    500: '#d97706', // Âmbar profissional
    600: '#b45309',
    700: '#92400e',
    800: '#78350f'
  },
  
  error: {
    50: '#fef2f2',
    500: '#dc2626', // Vermelho sóbrio
    600: '#b91c1c',
    700: '#991b1b',
    800: '#7f1d1d'
  },
  
  info: {
    50: '#eff6ff',
    500: '#2563eb',
    600: '#1d4ed8',
    700: '#1e40af',
    800: '#1e3a8a'
  },
  
  // Cores específicas de dashboard
  dashboard: {
    sidebar: '#1e293b',
    header: '#ffffff',
    background: '#f8fafc',
    cardBackground: '#ffffff',
    border: '#e2e8f0',
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      muted: '#94a3b8'
    }
  }
} as const

// Gradientes corporativos - sutis
export const buyerGradients = {
  header: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
  sidebar: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
  card: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
  button: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
  success: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
  warning: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
  danger: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
} as const

// Typography - compacta e legível para alta densidade
export const buyerTypography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Consolas', 'monospace']
  },
  
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.2rem' }],
    base: ['1rem', { lineHeight: '1.4rem' }],
    lg: ['1.125rem', { lineHeight: '1.5rem' }],
    xl: ['1.25rem', { lineHeight: '1.6rem' }],
    '2xl': ['1.5rem', { lineHeight: '1.8rem' }],
    '3xl': ['1.875rem', { lineHeight: '2rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.4rem' }]
  },
  
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700'
  },
  
  // Específico para dashboard
  dashboard: {
    heading: {
      fontSize: buyerTypography.fontSize['2xl'][0],
      fontWeight: '700',
      color: buyerColors.dashboard.text.primary
    },
    subheading: {
      fontSize: buyerTypography.fontSize.lg[0],
      fontWeight: '600',
      color: buyerColors.dashboard.text.secondary
    },
    body: {
      fontSize: buyerTypography.fontSize.sm[0],
      fontWeight: '400',
      color: buyerColors.dashboard.text.primary
    },
    caption: {
      fontSize: buyerTypography.fontSize.xs[0],
      fontWeight: '400',
      color: buyerColors.dashboard.text.muted
    }
  }
} as const

// Espaçamento - compacto para alta densidade
export const buyerSpacing = {
  px: '1px',
  0: '0px',
  0.5: '0.125rem',
  1: '0.25rem',
  1.5: '0.375rem',
  2: '0.5rem',
  2.5: '0.625rem',
  3: '0.75rem',
  3.5: '0.875rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  7: '1.75rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem'
} as const

// Border Radius - clean e profissional
export const buyerBorderRadius = {
  none: '0px',
  sm: '0.125rem',
  DEFAULT: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  full: '9999px'
} as const

// Sombras - discretas e funcionais
export const buyerBoxShadow = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  DEFAULT: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.06)',
  outline: '0 0 0 3px rgb(37 99 235 / 0.1)'
} as const

// Grid e layout específicos
export const buyerLayout = {
  // Sidebar
  sidebar: {
    width: '256px',
    widthCollapsed: '64px',
    backgroundColor: buyerColors.dashboard.sidebar
  },
  
  // Header
  header: {
    height: '64px',
    backgroundColor: buyerColors.dashboard.header,
    borderBottom: `1px solid ${buyerColors.dashboard.border}`
  },
  
  // Content areas
  content: {
    maxWidth: '1400px',
    padding: buyerSpacing[6]
  },
  
  // Cards e containers
  card: {
    padding: buyerSpacing[6],
    gap: buyerSpacing[4]
  }
} as const

// Animações - rápidas e funcionais
export const buyerAnimations = {
  // Duração - mais rápidas para produtividade
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms'
  },
  
  // Timing functions - sharp e responsivo
  timingFunction: {
    sharp: 'cubic-bezier(0.4, 0, 0.2, 1)',
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    smooth: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  },
  
  // Keyframes específicos
  keyframes: {
    'slide-in-left': {
      '0%': {
        opacity: '0',
        transform: 'translateX(-8px)'
      },
      '100%': {
        opacity: '1',
        transform: 'translateX(0)'
      }
    },
    'fade-in': {
      '0%': { opacity: '0' },
      '100%': { opacity: '1' }
    },
    'scale-in': {
      '0%': {
        opacity: '0',
        transform: 'scale(0.95)'
      },
      '100%': {
        opacity: '1',
        transform: 'scale(1)'
      }
    }
  }
} as const

// Componentes corporativos - tokens de alto nível
export const buyerComponents = {
  // Botões
  button: {
    primary: {
      backgroundColor: buyerColors.secondary[500],
      backgroundHover: buyerColors.secondary[600],
      color: '#ffffff',
      padding: `${buyerSpacing[2]} ${buyerSpacing[4]}`,
      borderRadius: buyerBorderRadius.md,
      fontSize: buyerTypography.fontSize.sm[0],
      fontWeight: buyerTypography.fontWeight.medium
    },
    secondary: {
      backgroundColor: 'transparent',
      backgroundHover: buyerColors.neutral[100],
      color: buyerColors.neutral[700],
      border: `1px solid ${buyerColors.neutral[300]}`
    },
    ghost: {
      backgroundColor: 'transparent',
      backgroundHover: buyerColors.neutral[100],
      color: buyerColors.neutral[600]
    }
  },
  
  // Cards
  card: {
    backgroundColor: buyerColors.dashboard.cardBackground,
    borderRadius: buyerBorderRadius.lg,
    boxShadow: buyerBoxShadow.sm,
    border: `1px solid ${buyerColors.dashboard.border}`,
    padding: buyerSpacing[6]
  },
  
  // Tables
  table: {
    header: {
      backgroundColor: buyerColors.neutral[50],
      color: buyerColors.neutral[700],
      fontSize: buyerTypography.fontSize.xs[0],
      fontWeight: buyerTypography.fontWeight.semibold,
      padding: `${buyerSpacing[2]} ${buyerSpacing[3]}`
    },
    row: {
      borderBottom: `1px solid ${buyerColors.neutral[200]}`,
      padding: `${buyerSpacing[2]} ${buyerSpacing[3]}`,
      fontSize: buyerTypography.fontSize.sm[0]
    },
    rowHover: {
      backgroundColor: buyerColors.neutral[50]
    }
  },
  
  // Forms
  input: {
    backgroundColor: '#ffffff',
    border: `1px solid ${buyerColors.neutral[300]}`,
    borderFocus: `2px solid ${buyerColors.secondary[500]}`,
    borderRadius: buyerBorderRadius.md,
    padding: `${buyerSpacing[2]} ${buyerSpacing[3]}`,
    fontSize: buyerTypography.fontSize.sm[0]
  },
  
  // KPIs e métricas
  kpi: {
    card: {
      backgroundColor: '#ffffff',
      border: `1px solid ${buyerColors.neutral[200]}`,
      borderRadius: buyerBorderRadius.lg,
      padding: buyerSpacing[5]
    },
    value: {
      fontSize: buyerTypography.fontSize['2xl'][0],
      fontWeight: buyerTypography.fontWeight.bold,
      color: buyerColors.primary[700]
    },
    label: {
      fontSize: buyerTypography.fontSize.sm[0],
      color: buyerColors.neutral[600]
    },
    change: {
      positive: {
        color: buyerColors.success[600],
        backgroundColor: buyerColors.success[50]
      },
      negative: {
        color: buyerColors.error[600],
        backgroundColor: buyerColors.error[50]
      }
    }
  },
  
  // Sidebar
  sidebar: {
    backgroundColor: buyerColors.dashboard.sidebar,
    width: buyerLayout.sidebar.width,
    item: {
      padding: `${buyerSpacing[2]} ${buyerSpacing[4]}`,
      color: buyerColors.neutral[300],
      colorActive: '#ffffff',
      colorHover: buyerColors.neutral[200],
      backgroundActive: buyerColors.secondary[600],
      backgroundHover: 'rgba(255, 255, 255, 0.1)'
    }
  }
} as const

// Tema completo corporativo
export const buyerTheme = {
  colors: buyerColors,
  gradients: buyerGradients,
  typography: buyerTypography,
  spacing: buyerSpacing,
  borderRadius: buyerBorderRadius,
  boxShadow: buyerBoxShadow,
  layout: buyerLayout,
  animations: buyerAnimations,
  components: buyerComponents
} as const

export default buyerTheme