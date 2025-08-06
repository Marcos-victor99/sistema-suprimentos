/**
 * Layout Dashboard de Compradores
 * Interface corporativa de alta densidade com sidebar e header
 */

import React, { ReactNode, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/features/auth/hooks/useAuth'
import { useBuyerContext } from '@/domains/buyer-dashboard/contexts/BuyerContext'
import { useTheme, useThemeClasses } from '@/design-system/theme-provider/ThemeProvider'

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
}

// Menu de Navegação
const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h6m2-4h6m-6-4h6m-6-4h6" />
      </svg>
    ),
    path: '/compradores/dashboard'
  },
  {
    id: 'solicitacoes',
    label: 'Solicitações',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    path: '/compradores/solicitacoes',
    badge: 12
  },
  {
    id: 'aprovacoes',
    label: 'Aprovações',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    path: '/compradores/aprovacoes',
    badge: 5,
    requiredRole: ['aprovador', 'admin']
  },
  {
    id: 'pedidos',
    label: 'Pedidos',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    path: '/compradores/pedidos',
    requiredRole: ['comprador', 'admin']
  },
  {
    id: 'fornecedores',
    label: 'Fornecedores',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    path: '/compradores/fornecedores',
    requiredRole: ['comprador', 'admin']
  },
  {
    id: 'relatorios',
    label: 'Relatórios',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    path: '/compradores/relatorios'
  },
  {
    id: 'admin',
    label: 'Administração',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    path: '/compradores/admin',
    requiredRole: ['admin'],
    subItems: [
      {
        id: 'usuarios',
        label: 'Usuários',
        icon: <span className="w-2 h-2 bg-current rounded-full" />,
        path: '/compradores/admin/usuarios'
      },
      {
        id: 'configuracoes',
        label: 'Configurações',
        icon: <span className="w-2 h-2 bg-current rounded-full" />,
        path: '/compradores/admin/configuracoes'
      }
    ]
  }
]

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
          sidebar-buyer fixed lg:static inset-y-0 left-0 z-50 transition-all duration-300
          ${sidebarCollapsed ? 'w-16' : 'w-64'}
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

        {/* Menu de Navegação */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {filteredMenuItems.map((item) => (
            <div key={item.id}>
              <Link
                to={item.path}
                className={`
                  flex items-center px-3 py-2.5 text-sm rounded-lg transition-all duration-200
                  ${isItemActive(item.path)
                    ? 'bg-slate-700 text-white font-medium'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }
                  ${sidebarCollapsed ? 'justify-center' : ''}
                `}
                title={sidebarCollapsed ? item.label : undefined}
              >
                {item.icon}
                {!sidebarCollapsed && (
                  <>
                    <span className="ml-3 flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-medium bg-red-500 text-white rounded-full">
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
                        className="ml-2 text-slate-400 hover:text-white"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={expandedSubmenu === item.id ? "M19 9l-7 7-7-7" : "M9 5l7 7-7 7"} />
                        </svg>
                      </button>
                    )}
                  </>
                )}
              </Link>
              
              {/* Submenu */}
              {item.subItems && !sidebarCollapsed && expandedSubmenu === item.id && (
                <div className="mt-1 ml-6 space-y-1">
                  {item.subItems.map((subItem) => (
                    <Link
                      key={subItem.id}
                      to={subItem.path}
                      className={`
                        flex items-center px-3 py-2 text-sm rounded-lg transition-colors
                        ${isItemActive(subItem.path)
                          ? 'bg-slate-700 text-white font-medium'
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/30'
                        }
                      `}
                    >
                      {subItem.icon}
                      <span className="ml-3">{subItem.label}</span>
                    </Link>
                  ))}
                </div>
              )}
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
                {filteredMenuItems.find(item => isItemActive(item.path))?.label || 'Página'}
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