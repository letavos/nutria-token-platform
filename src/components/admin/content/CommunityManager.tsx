
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Users, ExternalLink } from 'lucide-react';
import { CommunityLink, jsonToLocalizedText, localizedTextToJson } from '@/types/database';

export function CommunityManager() {
  const [community, setCommunity] = useState<CommunityLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingCommunity, setEditingCommunity] = useState<CommunityLink | null>(null);

  useEffect(() => {
    loadCommunity();
  }, []);

  const loadCommunity = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('community_links')
        .select('*')
        .order('order_index');

      if (error) throw error;

      const formattedData = (data || []).map(item => ({
        ...item,
        name: jsonToLocalizedText(item.name)
      }));

      setCommunity(formattedData);
    } catch (error) {
      console.error('Error loading community:', error);
      toast.error('Erro ao carregar comunidade');
    } finally {
      setLoading(false);
    }
  };

  const saveCommunity = async () => {
    if (!editingCommunity) return;

    try {
      const communityToSave = {
        ...editingCommunity,
        name: localizedTextToJson(editingCommunity.name)
      };

      if (editingCommunity.id) {
        const { error } = await supabase
          .from('community_links')
          .update(communityToSave)
          .eq('id', editingCommunity.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('community_links')
          .insert(communityToSave);
        if (error) throw error;
      }

      toast.success('Link da comunidade salvo com sucesso!');
      setEditingCommunity(null);
      setShowForm(false);
      loadCommunity();
    } catch (error) {
      console.error('Error saving community:', error);
      toast.error('Erro ao salvar link da comunidade');
    }
  };

  const deleteCommunity = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este link da comunidade?')) return;
    
    try {
      const { error } = await supabase
        .from('community_links')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      toast.success('Link da comunidade excluído com sucesso!');
      loadCommunity();
    } catch (error) {
      console.error('Error deleting community:', error);
      toast.error('Erro ao excluir link da comunidade');
    }
  };

  const createNew = () => {
    setEditingCommunity({
      name: { pt: '', en: '' },
      url: '',
      icon: 'ExternalLink',
      color: '#3b82f6',
      order_index: community.length,
      is_active: true
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold">Community Links</h4>
        <Button onClick={createNew}>
          <Plus className="h-4 w-4 mr-2" />
          Novo Link
        </Button>
      </div>

      {showForm && editingCommunity && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              {editingCommunity.id ? 'Editar Link' : 'Novo Link'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Nome (PT)</Label>
                <Input
                  value={editingCommunity.name.pt}
                  onChange={(e) => setEditingCommunity(prev => prev ? {
                    ...prev,
                    name: { ...prev.name, pt: e.target.value }
                  } : null)}
                  placeholder="Nome em português"
                />
              </div>
              <div>
                <Label>Nome (EN)</Label>
                <Input
                  value={editingCommunity.name.en}
                  onChange={(e) => setEditingCommunity(prev => prev ? {
                    ...prev,
                    name: { ...prev.name, en: e.target.value }
                  } : null)}
                  placeholder="Name in English"
                />
              </div>
            </div>

            <div>
              <Label>URL</Label>
              <Input
                value={editingCommunity.url}
                onChange={(e) => setEditingCommunity(prev => prev ? { ...prev, url: e.target.value } : null)}
                placeholder="https://..."
              />
            </div>

            <div>
              <Label>Ícone (Lucide React)</Label>
              <Input
                value={editingCommunity.icon}
                onChange={(e) => setEditingCommunity(prev => prev ? { ...prev, icon: e.target.value } : null)}
                placeholder="Twitter, MessageCircle, Users, ExternalLink..."
              />
            </div>

            <div>
              <Label>Cor</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  value={editingCommunity.color || '#3b82f6'}
                  onChange={(e) => setEditingCommunity(prev => prev ? {
                    ...prev,
                    color: e.target.value
                  } : null)}
                  className="w-20"
                />
                <Input
                  value={editingCommunity.color || '#3b82f6'}
                  onChange={(e) => setEditingCommunity(prev => prev ? {
                    ...prev,
                    color: e.target.value
                  } : null)}
                  placeholder="#3b82f6"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingCommunity.is_active}
                  onCheckedChange={(checked) => setEditingCommunity(prev => prev ? { ...prev, is_active: checked } : null)}
                />
                <Label>Ativo</Label>
              </div>
              <div className="flex gap-2">
                <Button onClick={saveCommunity} className="bg-primary">
                  Salvar Link
                </Button>
                <Button variant="outline" onClick={() => { setEditingCommunity(null); setShowForm(false); }}>
                  Cancelar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {community.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <ExternalLink className="h-4 w-4" />
                    <h4 className="font-semibold text-lg">{item.name.pt}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 break-all">{item.url}</p>
                  <div className="flex gap-2">
                    <Badge variant="outline">Ícone: {item.icon}</Badge>
                    <Badge variant={item.is_active ? 'default' : 'secondary'}>
                      {item.is_active ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setEditingCommunity(item);
                      setShowForm(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => item.id && deleteCommunity(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
