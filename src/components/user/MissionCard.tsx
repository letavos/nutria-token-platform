
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { 
  ExternalLink, 
  CheckCircle, 
  Clock, 
  Star, 
  Twitter, 
  MessageCircle, 
  Globe, 
  FileText,
  Gamepad2,
  Zap
} from 'lucide-react';

interface Mission {
  id: string;
  title: any;
  description: any;
  type: string;
  points: number;
  url?: string;
  is_active: boolean;
  is_daily: boolean;
}

interface UserMission {
  id: string;
  mission_id: string;
  status: 'pending' | 'completed' | 'failed';
  completed_at?: string;
}

interface MissionCardProps {
  mission: Mission;
  userMission?: UserMission;
  onUpdate: () => void;
}

export function MissionCard({ mission, userMission, onUpdate }: MissionCardProps) {
  const { user } = useAuth();
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);

  const getLocalizedText = (obj: any, field: 'title' | 'description') => {
    if (!obj || !obj[field]) return '';
    const text = obj[field];
    if (typeof text === 'string') return text;
    return text[language] || text.pt || '';
  };

  const getMissionIcon = (type: string) => {
    switch (type) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'telegram':
        return <MessageCircle className="h-5 w-5" />;
      case 'galxe':
        return <Globe className="h-5 w-5" />;
      case 'notion':
        return <FileText className="h-5 w-5" />;
      case 'onchain':
        return <Gamepad2 className="h-5 w-5" />;
      default:
        return <Zap className="h-5 w-5" />;
    }
  };

  const getMissionColor = (type: string) => {
    switch (type) {
      case 'twitter':
        return 'from-blue-400 to-blue-600';
      case 'telegram':
        return 'from-cyan-400 to-cyan-600';
      case 'galxe':
        return 'from-purple-400 to-purple-600';
      case 'notion':
        return 'from-gray-400 to-gray-600';
      case 'onchain':
        return 'from-green-400 to-green-600';
      default:
        return 'from-yellow-400 to-yellow-600';
    }
  };

  const handleStartMission = async () => {
    if (!user?.id) {
      toast.error('Você precisa estar logado para iniciar missões');
      return;
    }

    if (userMission?.status === 'completed') {
      toast.info('Esta missão já foi concluída!');
      return;
    }

    setLoading(true);
    try {
      // Create or update user mission
      const { error: missionError } = await supabase
        .from('user_missions')
        .upsert({
          user_id: user.id,
          mission_id: mission.id,
          status: 'pending'
        }, {
          onConflict: 'user_id,mission_id'
        });

      if (missionError) throw missionError;

      // If mission has URL, open it
      if (mission.url) {
        window.open(mission.url, '_blank');
      }

      toast.success('Missão iniciada! Complete a tarefa e clique em verificar.');
      onUpdate();
    } catch (error) {
      console.error('Error starting mission:', error);
      toast.error('Erro ao iniciar missão');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyMission = async () => {
    if (!user?.id) {
      toast.error('Você precisa estar logado');
      return;
    }

    setLoading(true);
    try {
      // Update mission status to completed and set completion time
      const { error } = await supabase
        .from('user_missions')
        .update({
          status: 'completed',
          completed_at: new Date().toISOString()
        })
        .eq('user_id', user.id)
        .eq('mission_id', mission.id);

      if (error) throw error;

      toast.success(`Missão concluída! Você ganhou ${mission.points} pontos!`);
      onUpdate();
    } catch (error) {
      console.error('Error verifying mission:', error);
      toast.error('Erro ao verificar missão');
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = () => {
    if (!userMission) {
      return {
        status: 'not_started',
        text: 'Não iniciada',
        color: 'bg-slate-600',
        icon: <Clock className="h-4 w-4" />
      };
    }

    switch (userMission.status) {
      case 'completed':
        return {
          status: 'completed',
          text: 'Concluída',
          color: 'bg-green-500',
          icon: <CheckCircle className="h-4 w-4" />
        };
      case 'pending':
        return {
          status: 'pending',
          text: 'Em andamento',
          color: 'bg-yellow-500',
          icon: <Clock className="h-4 w-4" />
        };
      case 'failed':
        return {
          status: 'failed',
          text: 'Falhou',
          color: 'bg-red-500',
          icon: <Clock className="h-4 w-4" />
        };
      default:
        return {
          status: 'not_started',
          text: 'Não iniciada',
          color: 'bg-slate-600',
          icon: <Clock className="h-4 w-4" />
        };
    }
  };

  const statusInfo = getStatusInfo();
  const title = getLocalizedText(mission, 'title');
  const description = getLocalizedText(mission, 'description');

  return (
    <Card className="bg-slate-700/50 border-slate-600 hover:bg-slate-700/70 transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 space-y-3">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 bg-gradient-to-r ${getMissionColor(mission.type)} rounded-full flex items-center justify-center text-white`}>
                {getMissionIcon(mission.type)}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="text-slate-400 text-sm">{description}</p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex items-center gap-2">
              <Badge className={`${statusInfo.color} text-white`}>
                {statusInfo.icon}
                <span className="ml-1">{statusInfo.text}</span>
              </Badge>
              <Badge variant="outline" className="border-yellow-400 text-yellow-400">
                <Star className="h-3 w-3 mr-1" />
                {mission.points} pontos
              </Badge>
              {mission.is_daily && (
                <Badge variant="outline" className="border-purple-400 text-purple-400">
                  Daily
                </Badge>
              )}
              <Badge variant="outline" className="border-slate-400 text-slate-400 capitalize">
                {mission.type}
              </Badge>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 ml-4">
            {statusInfo.status === 'not_started' && (
              <Button
                onClick={handleStartMission}
                disabled={loading}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              >
                {loading ? 'Carregando...' : 'Iniciar'}
                {mission.url && <ExternalLink className="h-4 w-4 ml-2" />}
              </Button>
            )}
            
            {statusInfo.status === 'pending' && (
              <Button
                onClick={handleVerifyMission}
                disabled={loading}
                className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              >
                {loading ? 'Verificando...' : 'Verificar'}
                <CheckCircle className="h-4 w-4 ml-2" />
              </Button>
            )}

            {statusInfo.status === 'completed' && (
              <Button disabled className="bg-green-500/50 cursor-not-allowed">
                <CheckCircle className="h-4 w-4 mr-2" />
                Concluída
              </Button>
            )}

            {mission.url && statusInfo.status !== 'not_started' && (
              <Button
                variant="outline"
                onClick={() => window.open(mission.url, '_blank')}
                className="border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
