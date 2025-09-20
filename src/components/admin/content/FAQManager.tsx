
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useLanguage } from '@/contexts/LanguageContext';
import { Plus, Edit, Trash, HelpCircle } from 'lucide-react';

interface FAQ {
  id: string;
  question: any;
  answer: any;
  order_index?: number;
  is_active: boolean;
  created_at: string;
}

export function FAQManager() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const { t, language } = useLanguage();

  const [formData, setFormData] = useState({
    question_pt: '',
    question_en: '',
    answer_pt: '',
    answer_en: '',
    order_index: 0
  });

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    try {
      const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .order('order_index', { ascending: true });

      if (error) throw error;
      setFaqs(data || []);
    } catch (error) {
      console.error('Error loading FAQs:', error);
      toast.error('Erro ao carregar FAQs');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const faqData = {
        question: {
          pt: formData.question_pt,
          en: formData.question_en
        },
        answer: {
          pt: formData.answer_pt,
          en: formData.answer_en
        },
        order_index: formData.order_index,
        is_active: true
      };

      if (editingFaq) {
        const { error } = await supabase
          .from('faqs')
          .update(faqData)
          .eq('id', editingFaq.id);

        if (error) throw error;
        toast.success('FAQ atualizada com sucesso!');
      } else {
        const { error } = await supabase
          .from('faqs')
          .insert([faqData]);

        if (error) throw error;
        toast.success('FAQ criada com sucesso!');
      }

      resetForm();
      loadFaqs();
    } catch (error) {
      console.error('Error saving FAQ:', error);
      toast.error('Erro ao salvar FAQ');
    }
  };

  const resetForm = () => {
    setFormData({
      question_pt: '',
      question_en: '',
      answer_pt: '',
      answer_en: '',
      order_index: 0
    });
    setEditingFaq(null);
    setIsCreating(false);
  };

  const handleEdit = (faq: FAQ) => {
    setFormData({
      question_pt: faq.question?.pt || '',
      question_en: faq.question?.en || '',
      answer_pt: faq.answer?.pt || '',
      answer_en: faq.answer?.en || '',
      order_index: faq.order_index || 0
    });
    setEditingFaq(faq);
    setIsCreating(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta FAQ?')) return;

    try {
      const { error } = await supabase
        .from('faqs')
        .delete()
        .eq('id', id);

      if (error) throw error;
      toast.success('FAQ excluída com sucesso!');
      loadFaqs();
    } catch (error) {
      console.error('Error deleting FAQ:', error);
      toast.error('Erro ao excluir FAQ');
    }
  };

  const handleToggleActive = async (faq: FAQ) => {
    try {
      const { error } = await supabase
        .from('faqs')
        .update({ is_active: !faq.is_active })
        .eq('id', faq.id);

      if (error) throw error;
      toast.success(`FAQ ${!faq.is_active ? 'ativada' : 'desativada'} com sucesso!`);
      loadFaqs();
    } catch (error) {
      console.error('Error toggling FAQ status:', error);
      toast.error('Erro ao alterar status da FAQ');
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
          <HelpCircle className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-bold">{t('admin.faqs')}</h3>
        </div>
        <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {t('admin.create')} FAQ
        </Button>
      </div>

      {isCreating && (
        <Card>
          <CardHeader>
            <CardTitle>
              {editingFaq ? `${t('admin.edit')} FAQ` : `${t('admin.create')} FAQ`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.question')} (PT)</label>
                  <Input
                    value={formData.question_pt}
                    onChange={(e) => setFormData({ ...formData, question_pt: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.question')} (EN)</label>
                  <Input
                    value={formData.question_en}
                    onChange={(e) => setFormData({ ...formData, question_en: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.answer')} (PT)</label>
                  <Textarea
                    value={formData.answer_pt}
                    onChange={(e) => setFormData({ ...formData, answer_pt: e.target.value })}
                    rows={4}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t('common.answer')} (EN)</label>
                  <Textarea
                    value={formData.answer_en}
                    onChange={(e) => setFormData({ ...formData, answer_en: e.target.value })}
                    rows={4}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">{t('common.order')}</label>
                <Input
                  type="number"
                  value={formData.order_index}
                  onChange={(e) => setFormData({ ...formData, order_index: parseInt(e.target.value) || 0 })}
                  className="w-32"
                />
              </div>

              <div className="flex gap-2">
                <Button type="submit">
                  {editingFaq ? t('admin.save') : t('admin.create')}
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
        {faqs.map((faq) => (
          <Card key={faq.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-semibold">
                      {faq.question?.[language as 'pt' | 'en'] || faq.question?.pt || 'Sem pergunta'}
                    </h4>
                    <Badge variant={faq.is_active ? 'default' : 'secondary'}>
                      {faq.is_active ? t('admin.active') : t('admin.inactive')}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mb-2">
                    {faq.answer?.[language as 'pt' | 'en'] || faq.answer?.pt || 'Sem resposta'}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Ordem: {faq.order_index} | Criado: {new Date(faq.created_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleActive(faq)}
                  >
                    {faq.is_active ? 'Desativar' : 'Ativar'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(faq)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(faq.id)}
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

      {faqs.length === 0 && (
        <div className="text-center py-12">
          <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-muted-foreground mb-2">
            Nenhuma FAQ encontrada
          </h3>
          <p className="text-muted-foreground">
            Clique em "Criar FAQ" para adicionar a primeira.
          </p>
        </div>
      )}
    </div>
  );
}
