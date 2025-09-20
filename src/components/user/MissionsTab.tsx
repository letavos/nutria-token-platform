
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Target, Clock, CheckCircle, ExternalLink, Play, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface Mission {
  id: string;
  title: any;
  description: any;
  points: number;
  type: string;
  is_daily: boolean;
  url?: string;
  verification_data?: any;
}

interface UserMission {
  id: string;
  mission_id: string;
  status: string;
  completed_at?: string;
  last_attempt?: string;
}

export function MissionsTab() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [missions, setMissions] = useState<Mission[]>([]);
  const [userMissions, setUserMissions] = useState<UserMission[]>([]);
  const [loading, setLoading] = useState(true);
  const [executingMissions, setExecutingMissions] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (user?.id) {
      console.log('[MissionsTab] user detected -> loading missions');
      setLoading(true);
      loadMissions();
    } else {
      console.log('[MissionsTab] no user -> stop loading');
      setLoading(false);
    }
  }, [user?.id]);

  const loadMissions = async () => {
    if (!user?.id) return;
    
    try {
      const { data: missionsData, error: missionsError } = await supabase
        .from('missions')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (missionsError) {
        console.error('Error loading missions:', missionsError);
      }

      const { data: userMissionsData, error: userMissionsError } = await supabase
        .from('user_missions')
        .select('*')
        .eq('user_id', user.id);

      if (userMissionsError) {
        console.error('Error loading user missions:', userMissionsError);
      }

      setMissions(missionsData || []);
      setUserMissions(userMissionsData || []);
    } catch (error) {
      console.error('Error loading missions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMissionStatus = (missionId: string) => {
    const userMission = userMissions.find(um => um.mission_id === missionId);
    return userMission?.status || 'pending';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-400" />;
      case 'verified':
        return <CheckCircle className="h-5 w-5 text-blue-400" />;
      default:
        return <Target className="h-5 w-5 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'verified':
        return 'text-blue-400';
      default:
        return 'text-slate-400';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Concluído</Badge>;
      case 'verified':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Verificado</Badge>;
      default:
        return <Badge className="bg-slate-500/20 text-slate-400 border-slate-500/30">Pendente</Badge>;
    }
  };

  const handleMissionAction = async (mission: Mission, action: 'view' | 'execute' | 'complete') => {
    if (!user?.id) return;

    try {
      switch (action) {
        case 'view':
          if (mission.url) {
            window.open(mission.url, '_blank');
          }
          break;

        case 'execute':
          setExecutingMissions(prev => new Set(prev).add(mission.id));
          
          // Abrir o link da missão para o usuário começar a validação
          if (mission.url) {
            window.open(mission.url, '_blank');
          }
          
          // Atualizar status para pending (usuário começou a missão)
          await updateMissionStatus(mission.id, 'pending');
          
          toast.success('Missão iniciada! Abra o link para completar a tarefa.');
          break;

        case 'complete':
          setExecutingMissions(prev => new Set(prev).add(mission.id));
          
          // Simular conclusão da missão
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          // Atualizar status para completed
          await updateMissionStatus(mission.id, 'completed');
          
          // Adicionar pontos ao usuário
          await addUserPoints(mission.points);
          
          toast.success(`Missão concluída! +${mission.points} pontos ganhos!`);
          break;
      }
    } catch (error) {
      console.error('Error executing mission action:', error);
      toast.error('Erro ao executar ação da missão');
    } finally {
      setExecutingMissions(prev => {
        const newSet = new Set(prev);
        newSet.delete(mission.id);
        return newSet;
      });
    }
  };

  const updateMissionStatus = async (missionId: string, status: 'pending' | 'completed' | 'verified') => {
    if (!user?.id) return;

    try {
      const existingUserMission = userMissions.find(um => um.mission_id === missionId);
      
      if (existingUserMission) {
        // Atualizar missão existente
        const { error } = await supabase
          .from('user_missions')
          .update({ 
            status, 
            last_attempt: new Date().toISOString(),
            completed_at: status === 'completed' ? new Date().toISOString() : null
          })
          .eq('id', existingUserMission.id);
        
        if (error) throw error;
      } else {
        // Criar nova entrada de missão do usuário
        const { error } = await supabase
          .from('user_missions')
          .insert({
            user_id: user.id,
            mission_id: missionId,
            status,
            last_attempt: new Date().toISOString(),
            completed_at: status === 'completed' ? new Date().toISOString() : null
          });
        
        if (error) throw error;
      }

      // Recarregar dados
      loadMissions();
    } catch (error) {
      console.error('Error updating mission status:', error);
      throw error;
    }
  };

  const addUserPoints = async (points: number) => {
    if (!user?.id) return;

    try {
      // Buscar pontos atuais do usuário
      const { data: userData, error: fetchError } = await supabase
        .from('profiles')
        .select('total_points')
        .eq('id', user.id)
        .single();

      if (fetchError) throw fetchError;

      const currentPoints = userData?.total_points || 0;
      const newPoints = currentPoints + points;

      // Atualizar pontos do usuário
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ total_points: newPoints })
        .eq('id', user.id);

      if (updateError) throw updateError;
    } catch (error) {
      console.error('Error adding user points:', error);
      throw error;
    }
  };

  const getMissionButtons = (mission: Mission, status: string) => {
    const isExecuting = executingMissions.has(mission.id);
    
    switch (status) {
      case 'completed':
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleMissionAction(mission, 'view')}
              disabled={isExecuting}
            >
              <Eye className="h-4 w-4 mr-2" />
              Ver
            </Button>
          </div>
        );
      
      case 'verified':
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleMissionAction(mission, 'view')}
              disabled={isExecuting}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Abrir
            </Button>
            <Button
              size="sm"
              onClick={() => handleMissionAction(mission, 'complete')}
              disabled={isExecuting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isExecuting ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Concluir
                </>
              )}
            </Button>
          </div>
        );
      
      default: // pending - usuário pode executar e depois marcar como concluída
        return (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleMissionAction(mission, 'view')}
              disabled={isExecuting}
            >
              <Eye className="h-4 w-4 mr-2" />
              Ver
            </Button>
            <Button
              size="sm"
              onClick={() => handleMissionAction(mission, 'execute')}
              disabled={isExecuting}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isExecuting ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Executar
                </>
              )}
            </Button>
            <Button
              size="sm"
              onClick={() => handleMissionAction(mission, 'complete')}
              disabled={isExecuting}
              className="bg-green-600 hover:bg-green-700"
            >
              {isExecuting ? (
                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Concluir
                </>
              )}
            </Button>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="grid gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-32 bg-slate-700/50 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Target className="h-5 w-5 text-blue-400" />
            {t('common.missions')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {missions.length > 0 ? (
            <div className="space-y-4">
              {missions.map((mission) => {
                const status = getMissionStatus(mission.id);
                const title = typeof mission.title === 'object' ? mission.title[language] || mission.title.pt : mission.title;
                const description = typeof mission.description === 'object' ? mission.description[language] || mission.description.pt : mission.description;
                
                return (
                  <div
                    key={mission.id}
                    className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg border border-slate-600/50"
                  >
                    <div className="flex items-center gap-4">
                      {getStatusIcon(status)}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-white">{title}</h4>
                          {getStatusBadge(status)}
                        </div>
                        <p className="text-sm text-slate-400 mb-2">{description}</p>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-green-400 font-medium">
                            +{mission.points} pontos
                          </span>
                          {mission.is_daily && (
                            <Badge variant="outline" className="text-blue-400 border-blue-500/30">
                              Diária
                            </Badge>
                          )}
                          <Badge variant="secondary" className="text-xs">
                            {mission.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {getMissionButtons(mission, status)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8">
              <Target className="h-12 w-12 text-slate-600 mx-auto mb-4" />
              <p className="text-slate-400 mb-2">{t('common.noMissions')}</p>
              <p className="text-sm text-slate-500">
                {t('common.checkBackLater')}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
