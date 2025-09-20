
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { Plus, Edit, Trash, PieChart } from 'lucide-react';

interface TokenomicsItem {
  id: string;
  label: any;
  percentage: number;
  color: string;
  order_index?: number;
  is_active: boolean;
  created_at: string;
}

export function TokenomicsManager() {
  const [tokenomics, setTokenomics] = useState<TokenomicsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<TokenomicsItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    label_pt: '',
    label_en: '',
    percentage: 0,
    color: '#10b981',
    order_index: 0
  });

  useEffect(() => {
    loadTokenomics();
  }, []);

  const loadTokenomics = async () => {
    try {
      const { data, error } = await supabase
        .from('tokenomics')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setTokenomics(data || []);
    } catch (error) {
      console.error('Error loading tokenomics:', error);
      toast.error('Erro ao carregar tokenomics');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const tokenomicsData = {
        label: {
          pt: formData.label_pt,
          en: formData.label_en
        },
        percentage: formData.percentage,
        color: formData.color,
        order_index: formData.order_index,
        is_active: true
      };

      if (editingItem) {
        const { error } = await supabase
          .from('tokenomics')
          .update(tokenomicsData)
          .eq('id', editingItem.id);

        if (error) throw error;
        toast.success('Item de tokenomics atualizado com sucesso!');
      } else {
        const { error } = await supabase
          .from('tokenomics')
          .insert([tokenomicsData]);

        if (error) throw error;
        toast.success('Item de tokenomics criado com sucesso!');
      }

      resetForm();
      loadTokenomics();
    } catch (error) {
      console.error('Error saving tokenomics:', error);
      toast.error('Erro ao salvar tokenomics');
    }
  };

  const resetForm = () => {
    setFormData({
      label_pt: '',
      label_en: '',
      percentage: 0,
      color: '#10b981',
      order_index: 0
    });
    setEditingItem(null);
    setIsCreating(false);
  };

  const handleEdit = (item: TokenomicsItem) => {
    setFormData({
      label_pt: item.label?.pt || '',
      label_en: item.label?.en || '',
      percentage: item.percentage,
      color: item.color,
      order_index: item.order_index || 0
    });
    setEditingItem(item);
    setIsCreating(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este item de tokenomics?')) return;

    try {
      const { error } = await supabase
        .from('tokenomics')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Item de tokenomics excluído com sucesso!');
      loadTokenomics();
    } catch (error) {
      console.error('Error deleting tokenomics:', error);
      toast.error('Erro ao excluir item de tokenomics');
    }
  };

  const handleToggleActive = async (item: TokenomicsItem) => {
    try {
      const { error } = await supabase
        .from('tokenomics')
        .update({ is_active: !item.is_active })
        .eq('id', item.id);

      if (error) throw error;
      toast.success(`Item ${!item.is_active ? 'ativado' : 'desativado'} com sucesso!`);
      loadTokenomics();
    } catch (error) {
      console.error('Error toggling tokenomics status:', error);
      toast.error('Erro ao alterar status do item');
    }
  };

  const totalPercentage = tokenomics
    .filter(item => item.is_active)
    .reduce((sum, item) => sum + item.percentage, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <PieChart className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-bold">{t('admin.tokenomics')}</h3>
          <Badge variant={totalPercentage === 100 ? 'default' : 'destructive'}>
            Total: {totalPercentage}%
          </Badge>
        </div>
        <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {t('admin.create')} Item
        </Button>
      </div>

      {totalPercentage !== 100 && (
        <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-900/20">
          <CardContent className="p-4">
            <p className="text-yellow-800 dark:text-yellow-200">
              ⚠️ Atenção: O total das porcentagens deve somar 100%. Atual: {totalPercentage}%
            </p>
          </CardContent>
        </Card>
      )}

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingItem ? `${t('admin.edit')} Item` : `${t('admin.create')} Item`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Label (PT)</label>
                  <Input
                    value={formData.label_pt}
                    onChange={(e) => setFormData({ ...formData, label_pt: e.target.value })}
                    placeholder="ex: Liquidez"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Label (EN)</label>
                  <Input
                    value={formData.label_en}
                    onChange={(e) => setFormData({ ...formData, label_en: e.target.value })}
                    placeholder="ex: Liquidity"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.percentage')} (%)</label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.percentage}
                    onChange={(e) => setFormData({ ...formData, percentage: parseFloat(e.target.value) || 0 })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.color')}</label>
                  <Input
                    type="color"
                    value={formData.color}
                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.order')}</label>
                  <Input
                    type="number"
                    value={formData.order_index}
                    onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit">
                  {editingItem ? t('admin.save') : t('admin.create')}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  {t('admin.cancel')}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {tokenomics.map((item) => (
          <Card key={item.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <div>
                    <h4 className="text-lg font-semibold">
                      {item.label?.[language as 'pt' | 'en'] || item.label?.pt || 'Sem label'}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {item.percentage}% | Ordem: {item.order_index}
                    </p>
                  </div>
                  <Badge variant={item.is_active ? 'default' : 'secondary'}>
                    {item.is_active ? t('admin.active') : t('admin.inactive')}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleActive(item)}
                  >
                    {item.is_active ? 'Desativar' : 'Ativar'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(item)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {tokenomics.length === 0 && (
        <div className="text-center py-12">
          <PieChart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            Nenhum item de tokenomics encontrado
          </h3>
          <p className="text-muted-foreground">
            Clique em "Criar Item" para adicionar o primeiro.
          </p>
        </div>
      )}
    </div>
  );
}
