/**
 * Layout Dashboard de Compradores
 * Interface corporativa de alta densidade com sidebar e header
 */

import React, { ReactNode, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useBuyerContext } from '@/domains/buyer-dashboard/contexts/BuyerContext'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'
import { 
  LayoutDashboard,
  ShoppingCart,
  CheckCircle,
  Package,
  Box,
  Building2,
  Truck,
  MapPin,
  BarChart3,
  Settings,
  Users,
  Cog
} from 'lucide-react'

// Tipos
interface BuyerDashboardLayoutProps {
  children: ReactNode
  className?: string
}

interface MenuItem {
  id: string
  label: string
  icon: ReactNode
  path: string
  badge?: number
  requiredRole?: string[]
  subItems?: MenuItem[]
  group?: string
}

interface MenuGroup {
  id: string
  label: string
  items: MenuItem[]
}

// Menu de Navegação Expandido com Grupos
const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'dashboard',
    label: 'Dashboard & Analytics',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: <LayoutDashboard className="w-5 h-5" />,
        path: '/compradores/dashboard',
        group: 'dashboard'
      },
      {
        id: 'relatorios',
        label: 'Relatórios',
        icon: <BarChart3 className="w-5 h-5" />,
        path: '/compradores/relatorios',
        group: 'dashboard'
      }
    ]
  },
  {
    id: 'processes',
    label: 'Processos',
    items: [
      {
        id: 'solicitacoes',
        label: 'Solicitações',
        icon: <ShoppingCart className="w-5 h-5" />,
        path: '/compradores/solicitacoes',
        badge: 12,
        group: 'processes'
      },
      {
        id: 'aprovacoes',
        label: 'Aprovações',
        icon: <CheckCircle className="w-5 h-5" />,
        path: '/compradores/aprovacoes',
        badge: 5,
        requiredRole: ['aprovador', 'admin'],
        group: 'processes'
      },
      {
        id: 'pedidos',
        label: 'Pedidos',
        icon: <Package className="w-5 h-5" />,
        path: '/compradores/pedidos',
        requiredRole: ['comprador', 'admin'],
        group: 'processes'
      }
    ]
  },
  {
    id: 'registry',
    label: 'Cadastros',
    items: [
      {
        id: 'produtos',
        label: 'Produtos',
        icon: <Box className="w-5 h-5" />,
        path: '/compradores/cadastros/produtos',
        requiredRole: ['comprador', 'admin'],
        group: 'registry'
      },
      {
        id: 'fornecedores',
        label: 'Fornecedores',
        icon: <Building2 className="w-5 h-5" />,
        path: '/compradores/cadastros/fornecedores',
        requiredRole: ['comprador', 'admin'],
        group: 'registry'
      },
      {
        id: 'transportadoras',
        label: 'Transportadoras',
        icon: <Truck className="w-5 h-5" />,
        path: '/compradores/cadastros/transportadoras',
        requiredRole: ['comprador', 'admin'],
        group: 'registry'
      }
    ]
  },
  {
    id: 'tracking',
    label: 'Rastreamento',
    items: [
      {
        id: 'entregas',
        label: 'Rastreador de Entregas',
        icon: <MapPin className="w-5 h-5" />,
        path: '/compradores/rastreamento',
        requiredRole: ['comprador', 'admin'],
        group: 'tracking'
      }
    ]
  },
  {
    id: 'system',
    label: 'Sistema',
    items: [
      {
        id: 'admin',
        label: 'Administração',
        icon: <Settings className="w-5 h-5" />,
        path: '/compradores/admin',
        requiredRole: ['admin'],
        group: 'system',
        subItems: [
          {
            id: 'usuarios',
            label: 'Usuários',
            icon: <Users className="w-4 h-4" />,
            path: '/compradores/admin/usuarios'
          },
          {
            id: 'configuracoes',
            label: 'Configurações',
            icon: <Cog className="w-4 h-4" />,
            path: '/compradores/admin/configuracoes'
          }
        ]
      }
    ]
  }
]

// Função para converter grupos em lista plana para compatibilidade
const MENU_ITEMS: MenuItem[] = MENU_GROUPS.flatMap(group => group.items)

export function BuyerDashboardLayout({ children, className = '' }: BuyerDashboardLayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { currentTheme } = useTheme()
  const classes = useThemeClasses()
  
  // Estados
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedSubmenu, setExpandedSubmenu] = useState<string | null>(null)

  // Filtrar menu baseado no papel do usuário
  const filteredMenuItems = MENU_ITEMS.filter(item => {
    if (!item.requiredRole) return true
    return item.requiredRole.includes(user?.papel || '')
  })

  // Filtrar grupos baseado nas permissões
  const filteredMenuGroups = MENU_GROUPS.map(group => ({
    ...group,
    items: group.items.filter(item => {
      if (!item.requiredRole) return true
      return item.requiredRole.includes(user?.papel || '')
    })
  })).filter(group => group.items.length > 0)

  // Verificar se item está ativo
  const isItemActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  // Handler do logout
  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="layout-buyer min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div 
        className={`
          sidebar-buyer fixed lg:static inset-y-0 left-0 z-50 transition-all duration-300 bg-slate-800 border-r border-slate-700
          ${sidebarCollapsed ? 'w-16' : 'w-72'}
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header da Sidebar */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-700">
          {!sidebarCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div>
                <h1 className="text-white font-semibold text-sm">Suprimentos</h1>
                <p className="text-slate-300 text-xs">Dashboard</p>
              </div>
            </div>
          )}
          
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {sidebarCollapsed ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu de Navegação com Grupos */}
        <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
          {filteredMenuGroups.map((group) => (
            <div key={group.id} className="space-y-1">
              {/* Label do Grupo */}
              {!sidebarCollapsed && (
                <div className="px-3 py-1">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    {group.label}
                  </p>
                </div>
              )}
              
              {/* Items do Grupo */}
              <div className="space-y-1">
                {group.items.map((item) => (
                  <div key={item.id}>
                    <Link
                      to={item.path}
                      className={`
                        flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-200 group
                        ${isItemActive(item.path)
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium shadow-lg border-l-4 border-blue-400'
                          : 'text-slate-300 hover:text-white hover:bg-slate-700/50 hover:border-l-4 hover:border-slate-500'
                        }
                        ${sidebarCollapsed ? 'justify-center' : ''}
                      `}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <div className={`flex-shrink-0 ${isItemActive(item.path) ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                        {item.icon}
                      </div>
                      {!sidebarCollapsed && (
                        <>
                          <span className="ml-3 flex-1 font-medium">{item.label}</span>
                          {item.badge && (
                            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold bg-red-500 text-white rounded-full animate-pulse">
                              {item.badge}
                            </span>
                          )}
                          {item.subItems && (
                            <button
                              onClick={(e) => {
                                e.preventDefault()
                                setExpandedSubmenu(
                                  expandedSubmenu === item.id ? null : item.id
                                )
                              }}
                              className="ml-2 text-slate-400 hover:text-white transition-transform duration-200"
                            >
                              <svg 
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  expandedSubmenu === item.id ? 'rotate-180' : ''
                                }`} 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                          )}
                        </>
                      )}
                    </Link>
                    
                    {/* Submenu */}
                    {item.subItems && !sidebarCollapsed && expandedSubmenu === item.id && (
                      <div className="mt-2 ml-6 space-y-1 border-l border-slate-600 pl-4">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.id}
                            to={subItem.path}
                            className={`
                              flex items-center px-3 py-2 text-sm rounded-lg transition-colors group
                              ${isItemActive(subItem.path)
                                ? 'bg-slate-700 text-white font-medium border-l-2 border-blue-400'
                                : 'text-slate-400 hover:text-white hover:bg-slate-700/30'
                              }
                            `}
                          >
                            <div className="flex-shrink-0">
                              {subItem.icon}
                            </div>
                            <span className="ml-3 text-sm">{subItem.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer da Sidebar */}
        <div className="border-t border-slate-700 p-3">
          {!sidebarCollapsed && (
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>v1.0.0</span>
              <span>Sistema Ativo</span>
            </div>
          )}
        </div>
      </div>

      {/* Overlay mobile */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="header-buyer bg-white shadow-sm">
          <div className="flex items-center justify-between h-16 px-6">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-500">
              <span>Dashboard</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-gray-900 font-medium">
                {(() => {
                  // Buscar item ativo em todos os grupos
                  for (const group of filteredMenuGroups) {
                    const activeItem = group.items.find(item => isItemActive(item.path))
                    if (activeItem) {
                      return activeItem.label
                    }
                    // Verificar submenus
                    for (const item of group.items) {
                      if (item.subItems) {
                        const activeSubItem = item.subItems.find(subItem => isItemActive(subItem.path))
                        if (activeSubItem) {
                          return `${item.label} / ${activeSubItem.label}`
                        }
                      }
                    }
                  }
                  return 'Página'
                })()}
              </span>
            </div>

            {/* Header Actions */}
            <div className="flex items-center space-x-3">
              {/* Search */}
              <div className="hidden md:block relative">
                <input
                  type="text"
                  placeholder="Buscar solicitações..."
                  className="w-64 pl-10 pr-4 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <svg className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              {/* Notifications */}
              <button className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Menu */}
              <div className="relative">
                <button className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {user?.nome?.charAt(0) || 'U'}
                    </span>
                  </div>
                  {user && (
                    <div className="hidden lg:block text-left">
                      <p className="text-sm font-medium text-gray-900">{user.nome}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.papel}</p>
                    </div>
                  )}
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Sair"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className={`content-buyer flex-1 p-6 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  )
}

export default BuyerDashboardLayout