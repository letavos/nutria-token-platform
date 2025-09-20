
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, MapPin, CheckCircle, Clock, Calendar } from 'lucide-react';
import { RoadmapPhase, jsonToLocalizedText, localizedTextToJson } from '@/types/database';

export function RoadmapManager() {
  const [roadmap, setRoadmap] = useState<RoadmapPhase[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingRoadmap, setEditingRoadmap] = useState<RoadmapPhase | null>(null);

  useEffect(() => {
    loadRoadmap();
  }, []);

  const loadRoadmap = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('roadmap_phases')
        .select('*')
        .order('order_index');

      if (error) throw error;

      const formattedData = (data || []).map(item => ({
        ...item,
        title: jsonToLocalizedText(item.title),
        description: jsonToLocalizedText(item.description)
      }));

      setRoadmap(formattedData);
    } catch (error) {
      console.error('Error loading roadmap:', error);
      toast.error('Erro ao carregar roadmap');
    } finally {
      setLoading(false);
    }
  };

  const saveRoadmap = async () => {
    if (!editingRoadmap) return;

    try {
      const roadmapToSave = {
        ...editingRoadmap,
        title: localizedTextToJson(editingRoadmap.title),
        description: localizedTextToJson(editingRoadmap.description)
      };

      if (editingRoadmap.id) {
        const { error } = await supabase
          .from('roadmap_phases')
          .update(roadmapToSave)
          .eq('id', editingRoadmap.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('roadmap_phases')
          .insert(roadmapToSave);
        if (error) throw error;
      }

      toast.success('Roadmap salvo com sucesso!');
      setEditingRoadmap(null);
      setShowForm(false);
      loadRoadmap();
    } catch (error) {
      console.error('Error saving roadmap:', error);
      toast.error('Erro ao salvar roadmap');
    }
  };

  const deleteRoadmap = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir esta fase do roadmap?')) return;
    
    try {
      const { error } = await supabase
        .from('roadmap_phases')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      toast.success('Fase do roadmap excluída com sucesso!');
      loadRoadmap();
    } catch (error) {
      console.error('Error deleting roadmap:', error);
      toast.error('Erro ao excluir roadmap');
    }
  };

  const createNew = () => {
    setEditingRoadmap({
      title: { pt: '', en: '' },
      description: { pt: '', en: '' },
      status: 'upcoming',
      icon: 'Calendar',
      order_index: roadmap.length,
      is_active: true
    });
    setShowForm(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'in_progress': return <Clock className="h-4 w-4 text-orange-500" />;
      default: return <Calendar className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed': return 'Concluído';
      case 'in_progress': return 'Em Progresso';
      default: return 'Próximo';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold">Roadmap Phases</h4>
        <Button onClick={createNew}>
          <Plus className="h-4 w-4 mr-2" />
          Nova Fase
        </Button>
      </div>

      {showForm && editingRoadmap && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              {editingRoadmap.id ? 'Editar Fase' : 'Nova Fase'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Título (PT)</Label>
                <Input
                  value={editingRoadmap.title.pt}
                  onChange={(e) => setEditingRoadmap(prev => prev ? {
                    ...prev,
                    title: { ...prev.title, pt: e.target.value }
                  } : null)}
                  placeholder="Título em português"
                />
              </div>
              <div>
                <Label>Título (EN)</Label>
                <Input
                  value={editingRoadmap.title.en}
                  onChange={(e) => setEditingRoadmap(prev => prev ? {
                    ...prev,
                    title: { ...prev.title, en: e.target.value }
                  } : null)}
                  placeholder="Title in English"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Descrição (PT)</Label>
                <Textarea
                  value={editingRoadmap.description.pt}
                  onChange={(e) => setEditingRoadmap(prev => prev ? {
                    ...prev,
                    description: { ...prev.description, pt: e.target.value }
                  } : null)}
                  placeholder="Descrição em português"
                  rows={3}
                />
              </div>
              <div>
                <Label>Descrição (EN)</Label>
                <Textarea
                  value={editingRoadmap.description.en}
                  onChange={(e) => setEditingRoadmap(prev => prev ? {
                    ...prev,
                    description: { ...prev.description, en: e.target.value }
                  } : null)}
                  placeholder="Description in English"
                  rows={3}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Status</Label>
                <Select
                  value={editingRoadmap.status}
                  onValueChange={(value) => setEditingRoadmap(prev => prev ? { ...prev, status: value } : null)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upcoming">Próximo</SelectItem>
                    <SelectItem value="in_progress">Em Progresso</SelectItem>
                    <SelectItem value="completed">Concluído</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Ícone (Lucide React)</Label>
                <Input
                  value={editingRoadmap.icon || ''}
                  onChange={(e) => setEditingRoadmap(prev => prev ? { ...prev, icon: e.target.value } : null)}
                  placeholder="Rocket, Gift, Users, Gamepad2, Globe..."
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingRoadmap.is_active}
                  onCheckedChange={(checked) => setEditingRoadmap(prev => prev ? { ...prev, is_active: checked } : null)}
                />
                <Label>Ativo</Label>
              </div>
              <div className="flex gap-2">
                <Button onClick={saveRoadmap} className="bg-primary">
                  Salvar Fase
                </Button>
                <Button variant="outline" onClick={() => { setEditingRoadmap(null); setShowForm(false); }}>
                  Cancelar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {roadmap.map((item, index) => (
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusIcon(item.status)}
                    <h4 className="font-semibold text-lg">{item.title.pt}</h4>
                    <span className="text-sm text-muted-foreground">#{index + 1}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{item.description.pt}</p>
                  <div className="flex gap-2">
                    <Badge variant={
                      item.status === 'completed' ? 'default' : 
                      item.status === 'in_progress' ? 'secondary' : 'outline'
                    }>
                      {getStatusLabel(item.status)}
                    </Badge>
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
                      setEditingRoadmap(item);
                      setShowForm(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => item.id && deleteRoadmap(item.id)}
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
