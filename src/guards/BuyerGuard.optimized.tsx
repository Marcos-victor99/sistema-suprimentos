/**
 * BuyerGuard Otimizado com Sistema de Prompts
 * ============================================
 * Versão melhorada com mensagens contextualizadas
 */

import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import usePrompts from '@/hooks/usePrompts';
import { PromptSystem } from '@/lib/prompts/prompt-system';

interface BuyerGuardProps {
  children: React.ReactNode;
  requiredRole?: 'comprador' | 'admin';
  fallbackPath?: string;
}

export function BuyerGuard({ 
  children, 
  requiredRole = 'comprador',
  fallbackPath = '/login/comprador' 
}: BuyerGuardProps) {
  const location = useLocation();
  const { user, isLoading, isInitialized } = useAuth();
  const [loadingStep, setLoadingStep] = useState(0);
  const [errorState, setErrorState] = useState<string | null>(null);
  
  // Inicializar sistema de prompts com role do usuário
  const prompts = usePrompts({
    userRole: user?.role || requiredRole,
    module: 'BuyerGuard',
    debug: true
  });

  // ===========================
  // MODO DESENVOLVIMENTO
  // ===========================
  
  const isDevelopment = process.env.NODE_ENV === 'development';
  const isDemoMode = import.meta.env?.VITE_DEMO_MODE === 'true';
  
  // ===========================
  // LOADING PROGRESSIVO
  // ===========================
  
  useEffect(() => {
    if (isLoading && !errorState) {
      const loadingMessages = [
        PromptSystem.auth.loading.initial,
        PromptSystem.auth.loading.checkingSession,
        PromptSystem.auth.loading.validatingToken,
        PromptSystem.auth.loading.fetchingProfile,
        PromptSystem.auth.loading.checkingPermissions,
        PromptSystem.auth.loading.byRole[requiredRole] || PromptSystem.auth.loading.preparingDashboard,
        PromptSystem.auth.loading.almostReady
      ];
      
      const interval = setInterval(() => {
        setLoadingStep(prev => {
          if (prev < loadingMessages.length - 1) {
            return prev + 1;
          }
          return prev;
        });
      }, 1500);
      
      // Timeout handler com mensagens progressivas
      const timeout5s = setTimeout(() => {
        prompts.debug.warn('Loading taking longer than expected', { 
          step: loadingStep,
          route: location.pathname 
        });
      }, 5000);
      
      const timeout10s = setTimeout(() => {
        prompts.debug.error('Loading timeout warning', {
          step: loadingStep,
          route: location.pathname
        });
        setErrorState('timeout_warning');
      }, 10000);
      
      const timeout15s = setTimeout(() => {
        prompts.debug.error('Loading timeout error', {
          step: loadingStep,
          route: location.pathname
        });
        setErrorState('timeout_error');
        prompts.showError(
          { code: 'TIMEOUT_ERROR' },
          PromptSystem.auth.loading.timeout.error15s
        );
      }, 15000);
      
      return () => {
        clearInterval(interval);
        clearTimeout(timeout5s);
        clearTimeout(timeout10s);
        clearTimeout(timeout15s);
      };
    }
  }, [isLoading, loadingStep, errorState, requiredRole, location.pathname, prompts]);

  // ===========================
  // BYPASS DESENVOLVIMENTO
  // ===========================
  
  if (isDevelopment && isDemoMode && errorState === 'timeout_error') {
    prompts.debug.warn('Demo mode bypass activated after timeout');
    
    return (
      <div>
        <div className="bg-yellow-500 text-white p-2 text-center text-xs">
          🚨 MODO DEMO - Bypass de autenticação ativo
        </div>
        {children}
      </div>
    );
  }

  // ===========================
  // ESTADO DE LOADING
  // ===========================
  
  if (isLoading || !isInitialized) {
    const loadingMessages = [
      PromptSystem.auth.loading.initial,
      PromptSystem.auth.loading.checkingSession,
      PromptSystem.auth.loading.validatingToken,
      PromptSystem.auth.loading.fetchingProfile,
      PromptSystem.auth.loading.checkingPermissions,
      PromptSystem.auth.loading.byRole[requiredRole] || PromptSystem.auth.loading.preparingDashboard,
      PromptSystem.auth.loading.almostReady
    ];
    
    const currentMessage = loadingMessages[loadingStep] || loadingMessages[0];
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          
          {/* Mensagem Principal */}
          <div className="text-center space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Sistema de Suprimentos
            </h2>
            
            {/* Mensagem de Loading Contextualizada */}
            <p className="text-sm text-gray-600 animate-pulse">
              {currentMessage}
            </p>
            
            {/* Barra de Progresso */}
            <div className="relative pt-2">
              <div className="overflow-hidden h-2 text-xs flex rounded-full bg-gray-200">
                <div 
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
                  style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                />
              </div>
            </div>
            
            {/* Indicador de Passo */}
            <div className="text-xs text-gray-500">
              Passo {loadingStep + 1} de {loadingMessages.length}
            </div>
            
            {/* Aviso de Timeout */}
            {errorState === 'timeout_warning' && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-800">
                  {PromptSystem.auth.loading.timeout.warning10s}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===========================
  // VERIFICAÇÃO DE AUTENTICAÇÃO
  // ===========================
  
  if (!user) {
    prompts.debug.info('User not authenticated, redirecting to login', {
      from: location.pathname
    });
    
    // Mostrar mensagem antes de redirecionar
    prompts.auth.showSessionExpired();
    
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  // ===========================
  // VERIFICAÇÃO DE PERMISSÃO
  // ===========================
  
  const hasRequiredRole = 
    user.role === requiredRole || 
    user.role === 'admin' ||
    (requiredRole === 'comprador' && user.role === 'aprovador'); // Aprovador tem acesso de comprador
  
  if (!hasRequiredRole) {
    prompts.debug.warn('User lacks required role', {
      userRole: user.role,
      requiredRole,
      route: location.pathname
    });
    
    // Mostrar mensagem de erro contextualizada
    prompts.auth.showPermissionDenied();
    
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-100">
        <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full">
          {/* Ícone de Erro */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          
          {/* Mensagem de Erro */}
          <div className="text-center space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {PromptSystem.auth.errors.permissionDenied[user.role]?.title || 'Acesso Negado'}
            </h2>
            
            <p className="text-sm text-gray-600">
              {PromptSystem.auth.errors.permissionDenied[user.role]?.message}
            </p>
            
            {/* Solução Sugerida */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-800">
                💡 {PromptSystem.auth.errors.permissionDenied[user.role]?.solution}
              </p>
            </div>
            
            {/* Informações Técnicas (em modo debug) */}
            {prompts.context.metadata && isDevelopment && (
              <div className="mt-4 p-2 bg-gray-100 rounded text-xs font-mono text-gray-500">
                <div>Seu Role: {user.role}</div>
                <div>Role Necessário: {requiredRole}</div>
                <div>Rota: {location.pathname}</div>
              </div>
            )}
            
            {/* Ações */}
            <div className="flex gap-3 justify-center mt-6">
              <button
                onClick={() => window.history.back()}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm"
              >
                Voltar
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Página Inicial
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===========================
  // SUCESSO - RENDERIZAR CHILDREN
  // ===========================
  
  prompts.debug.info('BuyerGuard check passed', {
    user: user.email,
    role: user.role,
    route: location.pathname
  });
  
  return <>{children}</>;
}

export default BuyerGuard;