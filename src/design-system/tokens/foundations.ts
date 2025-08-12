/**
 * Design Tokens - Foundations
 * Tokens primitivos que servem como base para todo o sistema de design
 */

// ===== GLOBAL TOKENS =====

/**
 * Color Palette - Cores primitivas
 * Baseadas em HSL para melhor controle e variações
 */
export const globalColors = {
  // Primária - Azul Corporativo
  blue: {
    50: 'hsl(217, 91%, 98%)',   // #f8fafc
    100: 'hsl(216, 87%, 95%)',  // #f1f5f9
    200: 'hsl(215, 84%, 88%)',  // #e2e8f0
    300: 'hsl(213, 77%, 78%)',  // #cbd5e1
    400: 'hsl(209, 52%, 65%)',  // #94a3b8
    500: 'hsl(209, 25%, 53%)',  // #64748b - Base
    600: 'hsl(210, 25%, 42%)',  // #475569
    700: 'hsl(212, 31%, 32%)',  // #334155
    800: 'hsl(214, 43%, 22%)',  // #1e293b
    900: 'hsl(219, 85%, 13%)',  // #0f172a
    950: 'hsl(222, 84%, 5%)',   // #020617
  },

  // Secundária - Azul Ação
  indigo: {
    50: 'hsl(213, 100%, 97%)',  // #eff6ff
    100: 'hsl(214, 95%, 93%)',  // #dbeafe
    200: 'hsl(213, 97%, 87%)',  // #bfdbfe
    300: 'hsl(212, 96%, 78%)',  // #93c5fd
    400: 'hsl(213, 94%, 68%)',  // #60a5fa
    500: 'hsl(217, 91%, 60%)',  // #3b82f6 - Base ação
    600: 'hsl(221, 83%, 53%)',  // #2563eb
    700: 'hsl(224, 76%, 48%)',  // #1d4ed8
    800: 'hsl(226, 71%, 40%)',  // #1e40af
    900: 'hsl(224, 64%, 33%)',  // #1e3a8a
    950: 'hsl(226, 55%, 18%)',  // #172554
  },

  // Neutros - Escala de cinza
  neutral: {
    0: 'hsl(0, 0%, 100%)',      // #ffffff - Branco puro
    50: 'hsl(0, 0%, 98%)',      // #fafafa
    100: 'hsl(0, 0%, 96%)',     // #f5f5f5
    200: 'hsl(0, 0%, 90%)',     // #e5e5e5
    300: 'hsl(0, 0%, 83%)',     // #d4d4d4
    400: 'hsl(0, 0%, 64%)',     // #a3a3a3
    500: 'hsl(0, 0%, 45%)',     // #737373
    600: 'hsl(0, 0%, 32%)',     // #525252
    700: 'hsl(0, 0%, 25%)',     // #404040
    800: 'hsl(0, 0%, 15%)',     // #262626
    900: 'hsl(0, 0%, 9%)',      // #171717
    950: 'hsl(0, 0%, 4%)',      // #0a0a0a
    1000: 'hsl(0, 0%, 0%)',     // #000000 - Preto puro
  },

  // Semânticas
  semantic: {
    // Sucesso - Verde
    success: {
      50: 'hsl(138, 76%, 97%)',   // #f0fdf4
      100: 'hsl(141, 84%, 93%)',  // #dcfce7
      200: 'hsl(141, 79%, 85%)',  // #bbf7d0
      300: 'hsl(142, 77%, 73%)',  // #86efac
      400: 'hsl(142, 69%, 58%)',  // #4ade80
      500: 'hsl(142, 71%, 45%)',  // #22c55e
      600: 'hsl(142, 76%, 36%)',  // #16a34a
      700: 'hsl(142, 72%, 29%)',  // #15803d
      800: 'hsl(143, 64%, 24%)',  // #166534
      900: 'hsl(144, 61%, 20%)',  // #14532d
      950: 'hsl(145, 80%, 10%)',  // #052e16
    },

    // Aviso - Amarelo/Âmbar
    warning: {
      50: 'hsl(48, 100%, 96%)',   // #fffbeb
      100: 'hsl(48, 96%, 89%)',   // #fef3c7
      200: 'hsl(48, 97%, 77%)',   // #fde047
      300: 'hsl(46, 97%, 65%)',   // #facc15
      400: 'hsl(43, 96%, 56%)',   // #eab308
      500: 'hsl(38, 92%, 50%)',   // #f59e0b
      600: 'hsl(32, 95%, 44%)',   // #d97706
      700: 'hsl(26, 90%, 37%)',   // #b45309
      800: 'hsl(23, 83%, 31%)',   // #92400e
      900: 'hsl(22, 78%, 26%)',   // #78350f
      950: 'hsl(25, 95%, 12%)',   // #451a03
    },

    // Erro - Vermelho
    error: {
      50: 'hsl(0, 86%, 97%)',     // #fef2f2
      100: 'hsl(0, 93%, 94%)',    // #fee2e2
      200: 'hsl(0, 96%, 89%)',    // #fecaca
      300: 'hsl(0, 94%, 82%)',    // #fca5a5
      400: 'hsl(0, 91%, 71%)',    // #f87171
      500: 'hsl(0, 84%, 60%)',    // #ef4444
      600: 'hsl(0, 72%, 51%)',    // #dc2626
      700: 'hsl(0, 74%, 42%)',    // #b91c1c
      800: 'hsl(0, 70%, 35%)',    // #991b1b
      900: 'hsl(0, 63%, 31%)',    // #7f1d1d
      950: 'hsl(0, 75%, 15%)',    // #450a0a
    },

    // Info - Azul claro
    info: {
      50: 'hsl(204, 100%, 97%)',  // #eff6ff
      100: 'hsl(204, 94%, 94%)',  // #dbeafe
      200: 'hsl(201, 94%, 86%)',  // #bfdbfe
      300: 'hsl(199, 95%, 74%)',  // #93c5fd
      400: 'hsl(198, 93%, 60%)',  // #60a5fa
      500: 'hsl(199, 89%, 48%)',  // #3b82f6
      600: 'hsl(221, 83%, 53%)',  // #2563eb
      700: 'hsl(224, 76%, 48%)',  // #1d4ed8
      800: 'hsl(226, 71%, 40%)',  // #1e40af
      900: 'hsl(224, 64%, 33%)',  // #1e3a8a
      950: 'hsl(226, 55%, 18%)',  // #172554
    },
  },
} as const

/**
 * Typography Scale
 * Baseado em escala modular (1.25 - quinta perfeita)
 */
export const typography = {
  // Font Families
  fontFamily: {
    sans: [
      'Inter',
      '-apple-system',
      'BlinkMacSystemFont',
      'Segoe UI',
      'Roboto',
      'Helvetica Neue',
      'Arial',
      'sans-serif',
    ],
    mono: [
      'JetBrains Mono',
      'SF Mono',
      'Monaco',
      'Consolas',
      'Liberation Mono',
      'Courier New',
      'monospace',
    ],
    display: [
      'Inter',
      'system-ui',
      'sans-serif',
    ],
  },

  // Font Sizes (escala modular 1.25)
  fontSize: {
    '2xs': ['0.625rem', { lineHeight: '0.75rem' }],    // 10px
    'xs': ['0.75rem', { lineHeight: '1rem' }],         // 12px
    'sm': ['0.875rem', { lineHeight: '1.25rem' }],     // 14px
    'base': ['1rem', { lineHeight: '1.5rem' }],        // 16px - Base
    'lg': ['1.125rem', { lineHeight: '1.75rem' }],     // 18px
    'xl': ['1.25rem', { lineHeight: '1.75rem' }],      // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],         // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],    // 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],      // 36px
    '5xl': ['3rem', { lineHeight: '1' }],              // 48px
    '6xl': ['3.75rem', { lineHeight: '1' }],           // 60px
    '7xl': ['4.5rem', { lineHeight: '1' }],            // 72px
    '8xl': ['6rem', { lineHeight: '1' }],              // 96px
    '9xl': ['8rem', { lineHeight: '1' }],              // 128px
  },

  // Font Weights
  fontWeight: {
    thin: '100',
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },

  // Line Heights
  lineHeight: {
    none: '1',
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },

  // Letter Spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const

/**
 * Spacing Scale
 * Sistema baseado em 4px com progressão lógica
 */
export const spacing = {
  px: '1px',
  0: '0px',
  0.5: '0.125rem',    // 2px
  1: '0.25rem',       // 4px - Base mínima
  1.5: '0.375rem',    // 6px
  2: '0.5rem',        // 8px
  2.5: '0.625rem',    // 10px
  3: '0.75rem',       // 12px
  3.5: '0.875rem',    // 14px
  4: '1rem',          // 16px - Base padrão
  5: '1.25rem',       // 20px
  6: '1.5rem',        // 24px
  7: '1.75rem',       // 28px
  8: '2rem',          // 32px
  9: '2.25rem',       // 36px
  10: '2.5rem',       // 40px
  11: '2.75rem',      // 44px
  12: '3rem',         // 48px
  14: '3.5rem',       // 56px
  16: '4rem',         // 64px
  20: '5rem',         // 80px
  24: '6rem',         // 96px
  28: '7rem',         // 112px
  32: '8rem',         // 128px
  36: '9rem',         // 144px
  40: '10rem',        // 160px
  44: '11rem',        // 176px
  48: '12rem',        // 192px
  52: '13rem',        // 208px
  56: '14rem',        // 224px
  60: '15rem',        // 240px
  64: '16rem',        // 256px
  72: '18rem',        // 288px
  80: '20rem',        // 320px
  96: '24rem',        // 384px
} as const

/**
 * Border Radius
 * Sistema de arredondamento progressivo
 */
export const borderRadius = {
  none: '0px',
  sm: '0.125rem',     // 2px
  DEFAULT: '0.25rem', // 4px
  md: '0.375rem',     // 6px
  lg: '0.5rem',       // 8px
  xl: '0.75rem',      // 12px
  '2xl': '1rem',      // 16px
  '3xl': '1.5rem',    // 24px
  full: '9999px',
} as const

/**
 * Elevation (Box Shadows)
 * Sistema de elevação baseado em Material Design
 */
export const elevation = {
  none: 'none',
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.06)',
  
  // Elevações específicas para componentes
  focus: '0 0 0 3px rgb(59 130 246 / 0.1)',
  error: '0 0 0 3px rgb(239 68 68 / 0.1)',
  warning: '0 0 0 3px rgb(245 158 11 / 0.1)',
  success: '0 0 0 3px rgb(34 197 94 / 0.1)',
} as const

/**
 * Animation & Timing
 * Curvas e durações para animações consistentes
 */
export const animation = {
  // Durações
  duration: {
    instant: '0ms',
    fastest: '100ms',
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
    slowest: '500ms',
  },

  // Timing Functions (Easing)
  timingFunction: {
    linear: 'linear',
    ease: 'ease',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    
    // Custom easing para UX premium
    spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    anticipate: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },

  // Delays
  delay: {
    none: '0ms',
    short: '75ms',
    medium: '150ms',
    long: '300ms',
  },
} as const

/**
 * Grid & Layout
 * Sistema de grid e breakpoints responsivos
 */
export const layout = {
  // Breakpoints
  breakpoints: {
    xs: '320px',    // Mobile pequeno
    sm: '640px',    // Mobile
    md: '768px',    // Tablet
    lg: '1024px',   // Desktop
    xl: '1280px',   // Desktop grande
    '2xl': '1536px', // Desktop extra grande
  },

  // Container
  container: {
    center: true,
    padding: {
      DEFAULT: '1rem',
      sm: '2rem',
      lg: '4rem',
      xl: '5rem',
      '2xl': '6rem',
    },
    maxWidth: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1400px', // Máximo para dashboards
    },
  },

  // Grid
  grid: {
    columns: 12,
    gap: {
      xs: '0.5rem',   // 8px
      sm: '1rem',     // 16px
      md: '1.5rem',   // 24px
      lg: '2rem',     // 32px
      xl: '3rem',     // 48px
    },
  },

  // Z-Index
  zIndex: {
    hide: -1,
    base: 0,
    docked: 10,
    dropdown: 1000,
    sticky: 1100,
    banner: 1200,
    overlay: 1300,
    modal: 1400,
    popover: 1500,
    skipLink: 1600,
    toast: 1700,
    tooltip: 1800,
  },
} as const

/**
 * Opacity Scale
 * Valores de opacidade consistentes
 */
export const opacity = {
  0: '0',
  5: '0.05',
  10: '0.1',
  15: '0.15',
  20: '0.2',
  25: '0.25',
  30: '0.3',
  35: '0.35',
  40: '0.4',
  45: '0.45',
  50: '0.5',
  55: '0.55',
  60: '0.6',
  65: '0.65',
  70: '0.7',
  75: '0.75',
  80: '0.8',
  85: '0.85',
  90: '0.9',
  95: '0.95',
  100: '1',
} as const

/**
 * Foundation Tokens Collection
 * Exportação centralizada de todos os tokens primitivos
 */
export const foundations = {
  colors: globalColors,
  typography,
  spacing,
  borderRadius,
  elevation,
  animation,
  layout,
  opacity,
} as const

export default foundations