
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { Plus, Edit, Trash, Gift, ArrowUp, ArrowDown } from 'lucide-react';

interface Benefit {
  id: string;
  title: any;
  description: any;
  icon?: string;
  order_index?: number;
  is_active: boolean;
  created_at: string;
}

export function BenefitManager() {
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBenefit, setEditingBenefit] = useState<Benefit | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    title_pt: '',
    title_en: '',
    description_pt: '',
    description_en: '',
    icon: '',
    order_index: 0
  });

  useEffect(() => {
    loadBenefits();
  }, []);

  const loadBenefits = async () => {
    try {
      const { data, error } = await supabase
        .from('benefits')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setBenefits(data || []);
    } catch (error) {
      console.error('Error loading benefits:', error);
      toast.error('Erro ao carregar benefícios');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const benefitData = {
        title: {
          pt: formData.title_pt,
          en: formData.title_en
        },
        description: {
          pt: formData.description_pt,
          en: formData.description_en
        },
        icon: formData.icon || null,
        order_index: formData.order_index,
        is_active: true
      };

      if (editingBenefit) {
        const { error } = await supabase
          .from('benefits')
          .update(benefitData)
          .eq('id', editingBenefit.id);

        if (error) throw error;
        toast.success('Benefício atualizado com sucesso!');
      } else {
        const { error } = await supabase
          .from('benefits')
          .insert([benefitData]);

        if (error) throw error;
        toast.success('Benefício criado com sucesso!');
      }

      resetForm();
      loadBenefits();
    } catch (error) {
      console.error('Error saving benefit:', error);
      toast.error('Erro ao salvar benefício');
    }
  };

  const resetForm = () => {
    setFormData({
      title_pt: '',
      title_en: '',
      description_pt: '',
      description_en: '',
      icon: '',
      order_index: 0
    });
    setEditingBenefit(null);
    setIsCreating(false);
  };

  const handleEdit = (benefit: Benefit) => {
    setFormData({
      title_pt: benefit.title?.pt || '',
      title_en: benefit.title?.en || '',
      description_pt: benefit.description?.pt || '',
      description_en: benefit.description?.en || '',
      icon: benefit.icon || '',
      order_index: benefit.order_index || 0
    });
    setEditingBenefit(benefit);
    setIsCreating(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este benefício?')) return;

    try {
      const { error } = await supabase
        .from('benefits')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('Benefício excluído com sucesso!');
      loadBenefits();
    } catch (error) {
      console.error('Error deleting benefit:', error);
      toast.error('Erro ao excluir benefício');
    }
  };

  const handleToggleActive = async (benefit: Benefit) => {
    try {
      const { error } = await supabase
        .from('benefits')
        .update({ is_active: !benefit.is_active })
        .eq('id', benefit.id);

      if (error) throw error;
      toast.success(`Benefício ${!benefit.is_active ? 'ativado' : 'desativado'} com sucesso!`);
      loadBenefits();
    } catch (error) {
      console.error('Error toggling benefit status:', error);
      toast.error('Erro ao alterar status do benefício');
    }
  };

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
          <Gift className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-bold">{t('admin.benefits')}</h3>
        </div>
        <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {t('admin.create')} {t('admin.benefits')}
        </Button>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingBenefit ? `${t('admin.edit')} Benefício` : `${t('admin.create')} Benefício`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.title')} (PT)</label>
                  <Input
                    value={formData.title_pt}
                    onChange={(e) => setFormData({ ...formData, title_pt: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.title')} (EN)</label>
                  <Input
                    value={formData.title_en}
                    onChange={(e) => setFormData({ ...formData, title_en: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.description')} (PT)</label>
                  <Textarea
                    value={formData.description_pt}
                    onChange={(e) => setFormData({ ...formData, description_pt: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.description')} (EN)</label>
                  <Textarea
                    value={formData.description_en}
                    onChange={(e) => setFormData({ ...formData, description_en: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.icon')} (Lucide)</label>
                  <Input
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    placeholder="ex: Gift, Star, Trophy"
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
                  {editingBenefit ? t('admin.save') : t('admin.create')}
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
        {benefits.map((benefit) => (
          <Card key={benefit.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-semibold">
                      {benefit.title?.[language as 'pt' | 'en'] || benefit.title?.pt || 'Sem título'}
                    </h4>
                    <Badge variant={benefit.is_active ? 'default' : 'secondary'}>
                      {benefit.is_active ? t('admin.active') : t('admin.inactive')}
                    </Badge>
                    {benefit.icon && (
                      <Badge variant="outline">
                        {benefit.icon}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-2">
                    {benefit.description?.[language as 'pt' | 'en'] || benefit.description?.pt || 'Sem descrição'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Ordem: {benefit.order_index} | Criado: {new Date(benefit.created_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleActive(benefit)}
                  >
                    {benefit.is_active ? 'Desativar' : 'Ativar'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(benefit)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(benefit.id)}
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

      {benefits.length === 0 && (
        <div className="text-center py-12">
          <Gift className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            Nenhum benefício encontrado
          </h3>
          <p className="text-muted-foreground">
            Clique em "Criar Benefícios" para adicionar o primeiro.
          </p>
        </div>
      )}
    </div>
  );
}
