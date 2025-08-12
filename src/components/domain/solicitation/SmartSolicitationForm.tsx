import React, { useState, useEffect, useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/components/atoms/Button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import { Input } from '@/shared/components/ui/input';
import { Textarea } from '@/shared/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Separator } from '@/shared/components/ui/separator';
import { Progress } from '@/shared/components/ui/progress';
import { Alert, AlertDescription } from '@/shared/components/ui/alert';
import { 
  Plus, 
  Trash2, 
  Save, 
  Send, 
  AlertCircle, 
  CheckCircle, 
  Info,
  Calculator,
  Clock,
  DollarSign
} from 'lucide-react';
import { toast } from 'sonner';

/**
 * Schema de validação para um item da solicitação
 */
const itemSchema = z.object({
  id: z.string().optional(),
  description: z.string()
    .min(3, 'Descrição deve ter ao menos 3 caracteres')
    .max(500, 'Descrição não pode exceder 500 caracteres'),
  quantity: z.number()
    .min(1, 'Quantidade deve ser maior que zero')
    .max(10000, 'Quantidade muito alta'),
  unitPrice: z.number()
    .min(0.01, 'Preço unitário deve ser maior que zero')
    .max(1000000, 'Preço unitário muito alto'),
  totalPrice: z.number().min(0),
  unit: z.string().min(1, 'Unidade é obrigatória'),
  category: z.string().min(1, 'Categoria é obrigatória'),
  specifications: z.string().optional(),
  urgency: z.enum(['baixa', 'media', 'alta', 'urgente']).default('media')
});

/**
 * Schema principal do formulário de solicitação
 */
const solicitationSchema = z.object({
  title: z.string()
    .min(3, 'Título deve ter ao menos 3 caracteres')
    .max(200, 'Título não pode exceder 200 caracteres'),
  description: z.string()
    .min(10, 'Descrição deve ser detalhada (mínimo 10 caracteres)')
    .max(2000, 'Descrição não pode exceder 2000 caracteres'),
  costCenter: z.string()
    .min(1, 'Centro de custo é obrigatório'),
  priority: z.enum(['baixa', 'media', 'alta', 'urgente']).default('media'),
  expectedDeliveryDate: z.string()
    .min(1, 'Data de entrega esperada é obrigatória'),
  justification: z.string()
    .min(20, 'Justificativa deve ser detalhada (mínimo 20 caracteres)')
    .max(1000, 'Justificativa não pode exceder 1000 caracteres'),
  items: z.array(itemSchema)
    .min(1, 'Deve ter ao menos um item')
    .max(50, 'Máximo de 50 itens por solicitação'),
  attachments: z.array(z.string()).optional(),
  totalValue: z.number().min(0)
});

type SolicitationFormData = z.infer<typeof solicitationSchema>;
type ItemFormData = z.infer<typeof itemSchema>;

/**
 * Props do componente
 */
interface SmartSolicitationFormProps {
  onSubmit: (data: SolicitationFormData) => Promise<void>;
  onSaveDraft?: (data: Partial<SolicitationFormData>) => void;
  initialData?: Partial<SolicitationFormData>;
  isEditing?: boolean;
  className?: string;
}

/**
 * Componente de formulário inteligente com UX otimizada
 */
export const SmartSolicitationForm: React.FC<SmartSolicitationFormProps> = ({
  onSubmit,
  onSaveDraft,
  initialData,
  isEditing = false,
  className
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [formProgress, setFormProgress] = useState(0);
  const [budgetWarning, setBudgetWarning] = useState<string | null>(null);
  
  const form = useForm<SolicitationFormData>({
    resolver: zodResolver(solicitationSchema),
    defaultValues: {
      title: '',
      description: '',
      costCenter: '',
      priority: 'media',
      expectedDeliveryDate: '',
      justification: '',
      items: [
        {
          description: '',
          quantity: 1,
          unitPrice: 0,
          totalPrice: 0,
          unit: 'unidade',
          category: '',
          specifications: '',
          urgency: 'media'
        }
      ],
      attachments: [],
      totalValue: 0,
      ...initialData
    }
  });

  const { fields: items, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'items'
  });

  /**
   * Calcula o progresso do formulário baseado nos campos preenchidos
   */
  const calculateProgress = useCallback(() => {
    const watchedValues = form.watch();
    const requiredFields = ['title', 'description', 'costCenter', 'justification'];
    let filledFields = 0;
    let totalFields = requiredFields.length + 2; // +2 para items e expectedDeliveryDate
    
    // Campos obrigatórios
    requiredFields.forEach(field => {
      if (watchedValues[field as keyof typeof watchedValues]?.toString().trim()) {
        filledFields++;
      }
    });
    
    // Data de entrega
    if (watchedValues.expectedDeliveryDate) {
      filledFields++;
    }
    
    // Items válidos
    if (watchedValues.items && watchedValues.items.length > 0) {
      const validItems = watchedValues.items.filter(item => 
        item.description?.trim() && 
        item.quantity > 0 && 
        item.unitPrice > 0 &&
        item.category?.trim()
      );
      if (validItems.length > 0) {
        filledFields++;
      }
    }
    
    const progress = Math.round((filledFields / totalFields) * 100);
    setFormProgress(progress);
  }, [form]);

  /**
   * Auto-save do formulário
   */
  const autoSave = useCallback(async () => {
    const currentData = form.getValues();
    const errors = form.formState.errors;
    
    // Só salva se não há muitos erros críticos
    if (Object.keys(errors).length < 3) {
      try {
        await onSaveDraft?.(currentData);
        setLastSaved(new Date());
        toast.success('Rascunho salvo automaticamente', { 
          duration: 2000,
          icon: <Save className="w-4 h-4" />
        });
      } catch (error) {
        console.error('Erro ao salvar rascunho:', error);
      }
    }
  }, [form, onSaveDraft]);

  /**
   * Calcula automaticamente o preço total dos itens
   */
  const updateItemTotalPrice = useCallback((index: number) => {
    const quantity = form.getValues(`items.${index}.quantity`);
    const unitPrice = form.getValues(`items.${index}.unitPrice`);
    const totalPrice = quantity * unitPrice;
    
    form.setValue(`items.${index}.totalPrice`, totalPrice);
    
    // Atualiza o total geral
    const allItems = form.getValues('items');
    const grandTotal = allItems.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
    form.setValue('totalValue', grandTotal);
  }, [form]);

  /**
   * Verifica orçamento disponível no centro de custo
   */
  const checkBudget = useCallback(async (costCenter: string, totalValue: number) => {
    if (!costCenter || totalValue === 0) return;
    
    try {
      // Simulação de verificação de orçamento
      // TODO: Implementar chamada real para API
      const availableBudget = 50000; // Exemplo
      
      if (totalValue > availableBudget * 0.9) {
        setBudgetWarning(
          `⚠️ Valor alto! Disponível: ${availableBudget.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}`
        );
      } else {
        setBudgetWarning(null);
      }
    } catch (error) {
      console.error('Erro ao verificar orçamento:', error);
    }
  }, []);

  /**
   * Effects
   */
  
  // Auto-save a cada 30 segundos
  useEffect(() => {
    const interval = setInterval(autoSave, 30000);
    return () => clearInterval(interval);
  }, [autoSave]);

  // Calcula progresso quando formulário muda
  useEffect(() => {
    const subscription = form.watch(() => calculateProgress());
    return () => subscription.unsubscribe();
  }, [form, calculateProgress]);

  // Verifica orçamento quando centro de custo ou valor total muda
  useEffect(() => {
    const subscription = form.watch((values) => {
      if (values.costCenter && values.totalValue) {
        checkBudget(values.costCenter, values.totalValue);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, checkBudget]);

  /**
   * Handlers
   */
  
  const handleSubmit = async (data: SolicitationFormData) => {
    setIsSubmitting(true);
    try {
      await onSubmit(data);
      toast.success('Solicitação enviada com sucesso!', {
        icon: <CheckCircle className="w-4 h-4" />
      });
    } catch (error) {
      toast.error('Erro ao enviar solicitação. Tente novamente.', {
        icon: <AlertCircle className="w-4 h-4" />
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const addItem = () => {
    append({
      description: '',
      quantity: 1,
      unitPrice: 0,
      totalPrice: 0,
      unit: 'unidade',
      category: '',
      specifications: '',
      urgency: 'media'
    });
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      remove(index);
      // Recalcula total
      setTimeout(() => {
        const allItems = form.getValues('items');
        const grandTotal = allItems.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
        form.setValue('totalValue', grandTotal);
      }, 100);
    }
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      baixa: 'bg-gray-100 text-gray-800',
      media: 'bg-yellow-100 text-yellow-800',
      alta: 'bg-orange-100 text-orange-800',
      urgente: 'bg-red-100 text-red-800'
    };
    return colors[priority as keyof typeof colors] || colors.media;
  };

  return (
    <div className={cn('max-w-4xl mx-auto space-y-6', className)}>
      {/* Header com progresso */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>
                {isEditing ? 'Editar Solicitação' : 'Nova Solicitação de Compra'}
              </CardTitle>
              <CardDescription>
                Preencha todos os campos obrigatórios para enviar sua solicitação
              </CardDescription>
            </div>
            {lastSaved && (
              <div className="flex items-center text-sm text-green-600">
                <Clock className="w-4 h-4 mr-1" />
                Salvo às {lastSaved.toLocaleTimeString()}
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span>Progresso do formulário</span>
              <span className="font-medium">{formProgress}%</span>
            </div>
            <Progress value={formProgress} className="h-2" />
          </div>
        </CardHeader>
      </Card>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          {/* Informações Gerais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Info className="w-5 h-5 mr-2" />
                Informações Gerais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Título */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Título da Solicitação *</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Ex: Compra de equipamentos de informática"
                        className={cn(
                          form.formState.errors.title && 'border-red-500',
                          !form.formState.errors.title && field.value && 'border-green-500'
                        )}
                      />
                    </FormControl>
                    <FormMessage />
                    {field.value && field.value.length > 0 && field.value.length < 10 && (
                      <FormDescription className="text-yellow-600">
                        💡 Títulos mais descritivos ajudam na aprovação
                      </FormDescription>
                    )}
                  </FormItem>
                )}
              />

              {/* Grid com Centro de Custo e Prioridade */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="costCenter"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Centro de Custo *</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o centro de custo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="ti">TI - Tecnologia da Informação</SelectItem>
                          <SelectItem value="rh">RH - Recursos Humanos</SelectItem>
                          <SelectItem value="financeiro">Financeiro</SelectItem>
                          <SelectItem value="operacoes">Operações</SelectItem>
                          <SelectItem value="marketing">Marketing</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="priority"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Prioridade</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="baixa">
                            <div className="flex items-center">
                              <Badge variant="secondary" className={getPriorityColor('baixa')}>
                                Baixa
                              </Badge>
                            </div>
                          </SelectItem>
                          <SelectItem value="media">
                            <div className="flex items-center">
                              <Badge variant="secondary" className={getPriorityColor('media')}>
                                Média
                              </Badge>
                            </div>
                          </SelectItem>
                          <SelectItem value="alta">
                            <div className="flex items-center">
                              <Badge variant="secondary" className={getPriorityColor('alta')}>
                                Alta
                              </Badge>
                            </div>
                          </SelectItem>
                          <SelectItem value="urgente">
                            <div className="flex items-center">
                              <Badge variant="secondary" className={getPriorityColor('urgente')}>
                                Urgente
                              </Badge>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Descrição */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição Detalhada *</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Descreva detalhadamente o que está sendo solicitado, incluindo especificações técnicas, marca, modelo, etc."
                        className="min-h-[100px] resize-none"
                        maxLength={2000}
                      />
                    </FormControl>
                    <div className="flex justify-between items-center">
                      <FormMessage />
                      <span className="text-xs text-gray-500">
                        {field.value?.length || 0}/2000 caracteres
                      </span>
                    </div>
                  </FormItem>
                )}
              />

              {/* Justificativa e Data */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="justification"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Justificativa *</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Justifique a necessidade desta compra..."
                          className="min-h-[80px] resize-none"
                          maxLength={1000}
                        />
                      </FormControl>
                      <div className="flex justify-between items-center">
                        <FormMessage />
                        <span className="text-xs text-gray-500">
                          {field.value?.length || 0}/1000
                        </span>
                      </div>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="expectedDeliveryDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Data de Entrega Esperada *</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Items da Solicitação */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Calculator className="w-5 h-5 mr-2" />
                  Items da Solicitação
                </CardTitle>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addItem}
                  className="flex items-center"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Adicionar Item
                </Button>
              </div>
              {form.watch('totalValue') > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Valor Total:</span>
                  <span className="text-lg font-bold text-green-600">
                    {form.watch('totalValue').toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    })}
                  </span>
                </div>
              )}
              {budgetWarning && (
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    {budgetWarning}
                  </AlertDescription>
                </Alert>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item, index) => (
                <Card key={item.id} className="border-gray-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">Item {index + 1}</CardTitle>
                      {items.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(index)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {/* Descrição do item */}
                    <FormField
                      control={form.control}
                      name={`items.${index}.description`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Descrição do Item *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Ex: Notebook Dell Inspiron 15 3000"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Grid com quantidade, preço e unidade */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <FormField
                        control={form.control}
                        name={`items.${index}.quantity`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Qtd *</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="number"
                                min="1"
                                onChange={(e) => {
                                  field.onChange(parseInt(e.target.value) || 0);
                                  setTimeout(() => updateItemTotalPrice(index), 100);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`items.${index}.unit`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Unidade</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="unidade">Unidade</SelectItem>
                                <SelectItem value="metro">Metro</SelectItem>
                                <SelectItem value="quilograma">Quilograma</SelectItem>
                                <SelectItem value="litro">Litro</SelectItem>
                                <SelectItem value="caixa">Caixa</SelectItem>
                                <SelectItem value="pacote">Pacote</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`items.${index}.unitPrice`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preço Unit. *</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="0,00"
                                onChange={(e) => {
                                  field.onChange(parseFloat(e.target.value) || 0);
                                  setTimeout(() => updateItemTotalPrice(index), 100);
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormItem>
                        <FormLabel>Total</FormLabel>
                        <div className="flex items-center h-10 px-3 py-2 border border-input bg-background rounded-md text-sm font-medium">
                          {(form.watch(`items.${index}.totalPrice`) || 0).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                          })}
                        </div>
                      </FormItem>
                    </div>

                    {/* Categoria */}
                    <FormField
                      control={form.control}
                      name={`items.${index}.category`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Categoria *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecione a categoria" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="informatica">Informática</SelectItem>
                              <SelectItem value="moveis">Móveis</SelectItem>
                              <SelectItem value="papelaria">Papelaria</SelectItem>
                              <SelectItem value="limpeza">Material de Limpeza</SelectItem>
                              <SelectItem value="manutencao">Manutenção</SelectItem>
                              <SelectItem value="servicos">Serviços</SelectItem>
                              <SelectItem value="outros">Outros</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => autoSave()}
              disabled={isSubmitting}
              className="flex items-center"
            >
              <Save className="w-4 h-4 mr-2" />
              Salvar Rascunho
            </Button>
            
            <Button
              type="submit"
              disabled={isSubmitting || formProgress < 80}
              className="flex items-center sm:ml-auto"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  {isEditing ? 'Atualizar Solicitação' : 'Enviar Solicitação'}
                </>
              )}
            </Button>
          </div>
          
          {formProgress < 80 && (
            <Alert className="border-yellow-200 bg-yellow-50">
              <Info className="h-4 w-4 text-yellow-600" />
              <AlertDescription className="text-yellow-800">
                Complete pelo menos 80% do formulário para poder enviar a solicitação.
              </AlertDescription>
            </Alert>
          )}
        </form>
      </Form>
    </div>
  );
};

export default SmartSolicitationForm;