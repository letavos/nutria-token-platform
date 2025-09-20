
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Save, Target } from 'lucide-react';
import { Mission, jsonToLocalizedText, localizedTextToJson } from '@/types/database';

export default function MissionManager() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingMission, setEditingMission] = useState<Mission | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadMissions();
  }, []);

  const loadMissions = async () => {
    try {
      const { data, error } = await supabase
        .from('missions')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      
      const formattedMissions = (data || []).map(mission => ({
        ...mission,
        title: jsonToLocalizedText(mission.title),
        description: jsonToLocalizedText(mission.description)
      }));
      
      setMissions(formattedMissions);
    } catch (error) {
      console.error('Error loading missions:', error);
      toast.error('Erro ao carregar missões');
    } finally {
      setLoading(false);
    }
  };

  const saveMission = async () => {
    if (!editingMission) return;

    try {
      const missionToSave = {
        ...editingMission,
        title: localizedTextToJson(editingMission.title),
        description: localizedTextToJson(editingMission.description)
      };

      if (editingMission.id) {
        // Update existing
        const { error } = await supabase
          .from('missions')
          .update(missionToSave)
          .eq('id', editingMission.id);
        if (error) throw error;
      } else {
        // Create new
        const { error } = await supabase
          .from('missions')
          .insert(missionToSave);
        if (error) throw error;
      }

      toast.success('Missão salva com sucesso!');
      setEditingMission(null);
      setShowForm(false);
      loadMissions();
    } catch (error) {
      console.error('Error saving mission:', error);
      toast.error('Erro ao salvar missão');
    }
  };

  const deleteMission = async (id: string) => {
    try {
      const { error } = await supabase
        .from('missions')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      toast.success('Missão excluída com sucesso!');
      loadMissions();
    } catch (error) {
      console.error('Error deleting mission:', error);
      toast.error('Erro ao excluir missão');
    }
  };

  const getMissionTypeLabel = (type: string) => {
    const labels = {
      twitter: 'Twitter/X',
      telegram: 'Telegram',
      galxe: 'Galxe',
      notion: 'Notion',
      onchain: 'On-chain',
      custom: 'Personalizada'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getMissionTypeBadgeColor = (type: string) => {
    const colors = {
      twitter: 'bg-blue-500',
      telegram: 'bg-sky-500',
      galxe: 'bg-purple-500',
      notion: 'bg-gray-500',
      onchain: 'bg-green-500',
      custom: 'bg-orange-500'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500';
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Gerenciar Missões</h3>
        <Button 
          onClick={() => {
            setEditingMission({
              title: { pt: '', en: '' },
              description: { pt: '', en: '' },
              type: 'twitter',
              points: 0,
              url: '',
              is_active: true,
              is_daily: false
            });
            setShowForm(true);
          }}
        >
          <Plus className="h-4 w-4 mr-2" />
          Nova Missão
        </Button>
      </div>

      {showForm && editingMission && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              {editingMission.id ? 'Editar Missão' : 'Nova Missão'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Título (PT)</Label>
                <Input
                  value={editingMission.title.pt}
                  onChange={(e) => setEditingMission(prev => prev ? {
                    ...prev,
                    title: { ...prev.title, pt: e.target.value }
                  } : null)}
                />
              </div>
              <div>
                <Label>Título (EN)</Label>
                <Input
                  value={editingMission.title.en}
                  onChange={(e) => setEditingMission(prev => prev ? {
                    ...prev,
                    title: { ...prev.title, en: e.target.value }
                  } : null)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Descrição (PT)</Label>
                <Textarea
                  value={editingMission.description.pt}
                  onChange={(e) => setEditingMission(prev => prev ? {
                    ...prev,
                    description: { ...prev.description, pt: e.target.value }
                  } : null)}
                />
              </div>
              <div>
                <Label>Descrição (EN)</Label>
                <Textarea
                  value={editingMission.description.en}
                  onChange={(e) => setEditingMission(prev => prev ? {
                    ...prev,
                    description: { ...prev.description, en: e.target.value }
                  } : null)}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>Tipo</Label>
                <Select
                  value={editingMission.type}
                  onValueChange={(value: any) => setEditingMission(prev => prev ? {
                    ...prev,
                    type: value
                  } : null)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="twitter">Twitter/X</SelectItem>
                    <SelectItem value="telegram">Telegram</SelectItem>
                    <SelectItem value="galxe">Galxe</SelectItem>
                    <SelectItem value="notion">Notion</SelectItem>
                    <SelectItem value="onchain">On-chain</SelectItem>
                    <SelectItem value="custom">Personalizada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Pontos</Label>
                <Input
                  type="number"
                  value={editingMission.points}
                  onChange={(e) => setEditingMission(prev => prev ? {
                    ...prev,
                    points: parseInt(e.target.value) || 0
                  } : null)}
                />
              </div>
              <div>
                <Label>URL (opcional)</Label>
                <Input
                  value={editingMission.url || ''}
                  onChange={(e) => setEditingMission(prev => prev ? {
                    ...prev,
                    url: e.target.value
                  } : null)}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center space-x-2">
                <Switch
                  id="is_active"
                  checked={editingMission.is_active}
                  onCheckedChange={(checked) => setEditingMission(prev => prev ? {
                    ...prev,
                    is_active: checked
                  } : null)}
                />
                <Label htmlFor="is_active">Ativo</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="is_daily"
                  checked={editingMission.is_daily}
                  onCheckedChange={(checked) => setEditingMission(prev => prev ? {
                    ...prev,
                    is_daily: checked
                  } : null)}
                />
                <Label htmlFor="is_daily">Missão Diária</Label>
              </div>
            </div>

            <div className="flex gap-2">
              <Button onClick={saveMission}>
                <Save className="h-4 w-4 mr-2" />
                Salvar
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setEditingMission(null);
                  setShowForm(false);
                }}
              >
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {missions.map((mission) => (
          <Card key={mission.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold">{mission.title.pt}</h4>
                    <Badge 
                      className={`text-white ${getMissionTypeBadgeColor(mission.type)}`}
                    >
                      {getMissionTypeLabel(mission.type)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {mission.description.pt}
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="secondary">
                      +{mission.points} pontos
                    </Badge>
                    <Badge variant={mission.is_active ? 'default' : 'secondary'}>
                      {mission.is_active ? 'Ativo' : 'Inativo'}
                    </Badge>
                    {mission.is_daily && (
                      <Badge variant="outline">
                        Diária
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setEditingMission(mission);
                      setShowForm(true);
                    }}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => mission.id && deleteMission(mission.id)}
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
