import React, { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import {
  CheckCircle,
  Clock,
  Search,
  TrendingUp,
  CheckSquare,
  XCircle,
  UserCheck,
  Users,
  FileCheck,
  X,
  RotateCcw,
  FileText,
  CreditCard,
  PackageCheck,
  Archive,
  ArchiveX
} from 'lucide-react';

/**
 * 17 Status obrigatórios do fluxo de solicitação de compra
 */
export enum StatusSolicitacao {
  FILA_SOLICITACAO = 'fila_solicitacao',
  VALIDACAO = 'validacao',
  COTACAO = 'cotacao',
  COTACAO_GANHADORA = 'cotacao_ganhadora',
  HOMOLOGACAO_TECNICA = 'homologacao_tecnica',
  HOMOLOGACAO_REPROVADA = 'homologacao_reprovada',
  APROVACAO_SOLICITANTE = 'aprovacao_solicitante',
  APROVACAO_DIRETORIA = 'aprovacao_diretoria',
  PEDIDO_APROVADO = 'pedido_aprovado',
  PEDIDO_REPROVADO = 'pedido_reprovado',
  SEGUNDA_APROVACAO = 'segunda_aprovacao',
  CONTRATO_OC = 'contrato_oc',
  PAGAMENTO = 'pagamento',
  RECEBIMENTO = 'recebimento',
  CONCLUIDO = 'concluido',
  ARQUIVADO_CONCLUIDO = 'arquivado_concluido',
  ARQUIVADO_REPROVADO = 'arquivado_reprovado'
}

/**
 * Design tokens para cada status com cores, ícones e descrições
 */
const statusDesignTokens = {
  [StatusSolicitacao.FILA_SOLICITACAO]: {
    color: 'hsl(210, 15%, 60%)',
    bgColor: 'hsl(210, 15%, 98%)',
    borderColor: 'hsl(210, 15%, 85%)',
    icon: Clock,
    shortName: 'Fila',
    description: 'Aguardando processamento',
    category: 'pending'
  },
  [StatusSolicitacao.VALIDACAO]: {
    color: 'hsl(45, 93%, 47%)',
    bgColor: 'hsl(45, 93%, 95%)',
    borderColor: 'hsl(45, 93%, 80%)',
    icon: Search,
    shortName: 'Validação',
    description: 'Em processo de validação',
    category: 'processing'
  },
  [StatusSolicitacao.COTACAO]: {
    color: 'hsl(200, 100%, 50%)',
    bgColor: 'hsl(200, 100%, 97%)',
    borderColor: 'hsl(200, 100%, 80%)',
    icon: TrendingUp,
    shortName: 'Cotação',
    description: 'Coletando propostas',
    category: 'processing'
  },
  [StatusSolicitacao.COTACAO_GANHADORA]: {
    color: 'hsl(150, 100%, 40%)',
    bgColor: 'hsl(150, 100%, 97%)',
    borderColor: 'hsl(150, 100%, 75%)',
    icon: CheckSquare,
    shortName: 'Cotação Ganhadora',
    description: 'Proposta selecionada',
    category: 'approved'
  },
  [StatusSolicitacao.HOMOLOGACAO_TECNICA]: {
    color: 'hsl(260, 100%, 50%)',
    bgColor: 'hsl(260, 100%, 98%)',
    borderColor: 'hsl(260, 100%, 85%)',
    icon: CheckCircle,
    shortName: 'Homologação',
    description: 'Avaliação técnica',
    category: 'processing'
  },
  [StatusSolicitacao.HOMOLOGACAO_REPROVADA]: {
    color: 'hsl(0, 84%, 60%)',
    bgColor: 'hsl(0, 84%, 97%)',
    borderColor: 'hsl(0, 84%, 80%)',
    icon: XCircle,
    shortName: 'Homol. Reprovada',
    description: 'Falha na avaliação técnica',
    category: 'rejected'
  },
  [StatusSolicitacao.APROVACAO_SOLICITANTE]: {
    color: 'hsl(120, 60%, 50%)',
    bgColor: 'hsl(120, 60%, 97%)',
    borderColor: 'hsl(120, 60%, 80%)',
    icon: UserCheck,
    shortName: 'Aprov. Solicitante',
    description: 'Confirmação do solicitante',
    category: 'approval'
  },
  [StatusSolicitacao.APROVACAO_DIRETORIA]: {
    color: 'hsl(280, 70%, 55%)',
    bgColor: 'hsl(280, 70%, 98%)',
    borderColor: 'hsl(280, 70%, 85%)',
    icon: Users,
    shortName: 'Aprov. Diretoria',
    description: 'Aprovação gerencial',
    category: 'approval'
  },
  [StatusSolicitacao.PEDIDO_APROVADO]: {
    color: 'hsl(142, 76%, 36%)',
    bgColor: 'hsl(142, 76%, 97%)',
    borderColor: 'hsl(142, 76%, 80%)',
    icon: FileCheck,
    shortName: 'Pedido Aprovado',
    description: 'Autorização para OC',
    category: 'approved'
  },
  [StatusSolicitacao.PEDIDO_REPROVADO]: {
    color: 'hsl(0, 84%, 60%)',
    bgColor: 'hsl(0, 84%, 97%)',
    borderColor: 'hsl(0, 84%, 80%)',
    icon: X,
    shortName: 'Pedido Reprovado',
    description: 'Reprovação do pedido',
    category: 'rejected'
  },
  [StatusSolicitacao.SEGUNDA_APROVACAO]: {
    color: 'hsl(300, 70%, 55%)',
    bgColor: 'hsl(300, 70%, 98%)',
    borderColor: 'hsl(300, 70%, 85%)',
    icon: RotateCcw,
    shortName: '2ª Aprovação',
    description: 'Aprovação adicional',
    category: 'approval'
  },
  [StatusSolicitacao.CONTRATO_OC]: {
    color: 'hsl(210, 40%, 50%)',
    bgColor: 'hsl(210, 40%, 97%)',
    borderColor: 'hsl(210, 40%, 80%)',
    icon: FileText,
    shortName: 'Contrato/OC',
    description: 'Formalização da transação',
    category: 'processing'
  },
  [StatusSolicitacao.PAGAMENTO]: {
    color: 'hsl(25, 95%, 53%)',
    bgColor: 'hsl(25, 95%, 97%)',
    borderColor: 'hsl(25, 95%, 80%)',
    icon: CreditCard,
    shortName: 'Pagamento',
    description: 'Execução do pagamento',
    category: 'processing'
  },
  [StatusSolicitacao.RECEBIMENTO]: {
    color: 'hsl(190, 100%, 45%)',
    bgColor: 'hsl(190, 100%, 97%)',
    borderColor: 'hsl(190, 100%, 80%)',
    icon: PackageCheck,
    shortName: 'Recebimento',
    description: 'Confirmação de entrega',
    category: 'processing'
  },
  [StatusSolicitacao.CONCLUIDO]: {
    color: 'hsl(142, 76%, 36%)',
    bgColor: 'hsl(142, 76%, 97%)',
    borderColor: 'hsl(142, 76%, 80%)',
    icon: CheckCircle,
    shortName: 'Concluído',
    description: 'Processo finalizado',
    category: 'completed'
  },
  [StatusSolicitacao.ARQUIVADO_CONCLUIDO]: {
    color: 'hsl(210, 40%, 70%)',
    bgColor: 'hsl(210, 40%, 98%)',
    borderColor: 'hsl(210, 40%, 85%)',
    icon: Archive,
    shortName: 'Arquivado ✓',
    description: 'Concluído e arquivado',
    category: 'archived'
  },
  [StatusSolicitacao.ARQUIVADO_REPROVADO]: {
    color: 'hsl(0, 50%, 70%)',
    bgColor: 'hsl(0, 50%, 98%)',
    borderColor: 'hsl(0, 50%, 85%)',
    icon: ArchiveX,
    shortName: 'Arquivado ✗',
    description: 'Reprovado e arquivado',
    category: 'archived'
  }
} as const;

/**
 * Props do componente StatusFlowIndicator
 */
interface StatusFlowIndicatorProps {
  currentStatus: StatusSolicitacao;
  allStatuses?: StatusSolicitacao[];
  showLabels?: boolean;
  showDescription?: boolean;
  variant?: 'horizontal' | 'vertical' | 'compact';
  interactive?: boolean;
  onStatusClick?: (status: StatusSolicitacao) => void;
  className?: string;
}

/**
 * Componente que visualiza o fluxo completo de 17 etapas do processo de compra
 * com design responsivo e micro-interações
 */
export const StatusFlowIndicator: React.FC<StatusFlowIndicatorProps> = ({
  currentStatus,
  allStatuses = Object.values(StatusSolicitacao),
  showLabels = true,
  showDescription = false,
  variant = 'horizontal',
  interactive = false,
  onStatusClick,
  className
}) => {
  const [hoveredStatus, setHoveredStatus] = useState<StatusSolicitacao | null>(null);
  
  const currentIndex = allStatuses.indexOf(currentStatus);
  
  const getStatusState = (status: StatusSolicitacao, index: number) => {
    if (status === currentStatus) return 'current';
    if (index < currentIndex) return 'completed';
    return 'pending';
  };
  
  const getStatusStyles = (status: StatusSolicitacao, state: 'current' | 'completed' | 'pending') => {
    const config = statusDesignTokens[status];
    
    const baseStyles = 'transition-all duration-300 ease-in-out';
    
    switch (state) {
      case 'current':
        return cn(
          baseStyles,
          'ring-2 ring-offset-2 shadow-lg scale-105',
          'animate-pulse-soft'
        );
      case 'completed':
        return cn(
          baseStyles,
          'opacity-80 grayscale-0',
          interactive && 'hover:scale-105 hover:opacity-100'
        );
      case 'pending':
        return cn(
          baseStyles,
          'opacity-40 grayscale',
          interactive && 'hover:opacity-60 hover:grayscale-0'
        );
      default:
        return baseStyles;
    }
  };
  
  const renderStatusItem = (status: StatusSolicitacao, index: number) => {
    const config = statusDesignTokens[status];
    const state = getStatusState(status, index);
    const Icon = config.icon;
    const isHovered = hoveredStatus === status;
    
    return (
      <div
        key={status}
        className={cn(
          'flex items-center',
          variant === 'vertical' ? 'flex-col' : 'flex-row',
          variant === 'compact' ? 'min-w-[60px]' : 'min-w-[120px]',
          interactive && 'cursor-pointer',
          className
        )}
        onClick={() => interactive && onStatusClick?.(status)}
        onMouseEnter={() => setHoveredStatus(status)}
        onMouseLeave={() => setHoveredStatus(null)}
      >
        {/* Container do ícone */}
        <div
          className={cn(
            'relative flex items-center justify-center rounded-full border-2',
            variant === 'compact' ? 'w-8 h-8' : 'w-12 h-12',
            getStatusStyles(status, state)
          )}
          style={{
            backgroundColor: config.bgColor,
            borderColor: state === 'current' ? config.color : config.borderColor,
            color: config.color,
          }}
        >
          <Icon className={cn(
            variant === 'compact' ? 'w-3 h-3' : 'w-5 h-5'
          )} />
          
          {/* Pulse indicator para status ativo */}
          {state === 'current' && (
            <div 
              className="absolute w-full h-full rounded-full animate-ping opacity-30"
              style={{ backgroundColor: config.color }}
            />
          )}
        </div>
        
        {/* Labels e descrições */}
        {showLabels && variant !== 'compact' && (
          <div className={cn(
            'text-center',
            variant === 'vertical' ? 'mt-2' : 'ml-3'
          )}>
            <div className={cn(
              'text-xs font-medium',
              state === 'current' ? 'text-gray-900' : 'text-gray-600'
            )}>
              {config.shortName}
            </div>
            
            {(showDescription || isHovered) && (
              <div className={cn(
                'text-xs text-gray-500 mt-1 transition-opacity',
                isHovered ? 'opacity-100' : 'opacity-70'
              )}>
                {config.description}
              </div>
            )}
          </div>
        )}
        
        {/* Tooltip para versão compact */}
        {variant === 'compact' && isHovered && (
          <div className="absolute z-10 px-2 py-1 text-xs text-white bg-black rounded-md -top-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
            {config.description}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-black" />
          </div>
        )}
      </div>
    );
  };
  
  const renderConnector = (index: number) => {
    if (index === allStatuses.length - 1) return null;
    
    const isCompleted = index < currentIndex;
    
    return (
      <div
        className={cn(
          'flex-shrink-0',
          variant === 'vertical' ? 'h-6 w-px my-2' : 'w-6 h-px mx-2',
          isCompleted ? 'bg-green-400' : 'bg-gray-300',
          'transition-colors duration-300'
        )}
      />
    );
  };
  
  return (
    <div
      className={cn(
        'flex items-center',
        variant === 'vertical' ? 'flex-col' : 'flex-row',
        variant === 'horizontal' && 'overflow-x-auto pb-2',
        'transition-all duration-300'
      )}
    >
      {allStatuses.map((status, index) => (
        <React.Fragment key={status}>
          {renderStatusItem(status, index)}
          {renderConnector(index)}
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * Componente simplificado para mostrar apenas o status atual
 */
export const CurrentStatusBadge: React.FC<{
  status: StatusSolicitacao;
  animated?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ 
  status, 
  animated = true, 
  size = 'md' 
}) => {
  const config = statusDesignTokens[status];
  const Icon = config.icon;
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };
  
  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };
  
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full font-medium border',
        sizeClasses[size],
        animated && 'transition-all duration-200 hover:shadow-md',
        config.category === 'processing' && animated && 'animate-pulse-soft'
      )}
      style={{
        backgroundColor: config.bgColor,
        borderColor: config.borderColor,
        color: config.color,
      }}
    >
      <Icon className={cn(iconSizes[size], 'mr-1.5')} />
      {config.shortName}
      
      {/* Pulse indicator para status ativos */}
      {config.category === 'processing' && animated && (
        <div className="ml-2 w-2 h-2 rounded-full animate-ping opacity-60"
             style={{ backgroundColor: config.color }} />
      )}
    </div>
  );
};

/**
 * Hook para obter informações de status
 */
export const useStatusInfo = (status: StatusSolicitacao) => {
  return statusDesignTokens[status];
};

/**
 * Utility para determinar próximo status baseado na lógica de negócio
 */
export const getNextPossibleStatuses = (
  currentStatus: StatusSolicitacao
): StatusSolicitacao[] => {
  const transitions: Record<StatusSolicitacao, StatusSolicitacao[]> = {
    [StatusSolicitacao.FILA_SOLICITACAO]: [StatusSolicitacao.VALIDACAO],
    [StatusSolicitacao.VALIDACAO]: [StatusSolicitacao.COTACAO],
    [StatusSolicitacao.COTACAO]: [StatusSolicitacao.COTACAO_GANHADORA],
    [StatusSolicitacao.COTACAO_GANHADORA]: [StatusSolicitacao.HOMOLOGACAO_TECNICA],
    [StatusSolicitacao.HOMOLOGACAO_TECNICA]: [
      StatusSolicitacao.APROVACAO_SOLICITANTE,
      StatusSolicitacao.HOMOLOGACAO_REPROVADA
    ],
    [StatusSolicitacao.HOMOLOGACAO_REPROVADA]: [StatusSolicitacao.ARQUIVADO_REPROVADO],
    [StatusSolicitacao.APROVACAO_SOLICITANTE]: [StatusSolicitacao.APROVACAO_DIRETORIA],
    [StatusSolicitacao.APROVACAO_DIRETORIA]: [
      StatusSolicitacao.PEDIDO_APROVADO,
      StatusSolicitacao.PEDIDO_REPROVADO,
      StatusSolicitacao.SEGUNDA_APROVACAO
    ],
    [StatusSolicitacao.PEDIDO_APROVADO]: [StatusSolicitacao.CONTRATO_OC],
    [StatusSolicitacao.PEDIDO_REPROVADO]: [StatusSolicitacao.ARQUIVADO_REPROVADO],
    [StatusSolicitacao.SEGUNDA_APROVACAO]: [
      StatusSolicitacao.PEDIDO_APROVADO,
      StatusSolicitacao.PEDIDO_REPROVADO
    ],
    [StatusSolicitacao.CONTRATO_OC]: [StatusSolicitacao.PAGAMENTO],
    [StatusSolicitacao.PAGAMENTO]: [StatusSolicitacao.RECEBIMENTO],
    [StatusSolicitacao.RECEBIMENTO]: [StatusSolicitacao.CONCLUIDO],
    [StatusSolicitacao.CONCLUIDO]: [StatusSolicitacao.ARQUIVADO_CONCLUIDO],
    [StatusSolicitacao.ARQUIVADO_CONCLUIDO]: [],
    [StatusSolicitacao.ARQUIVADO_REPROVADO]: []
  };
  
  return transitions[currentStatus] || [];
};

export default StatusFlowIndicator;