
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Copy, Edit, Save, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Profile {
  id: string;
  username: string | null;
  email: string | null;
  referral_code: string | null;
  total_points: number;
}

interface UserProfileActionsProps {
  profile: Profile;
  onProfileUpdate: () => void;
}

export function UserProfileActions({ profile, onProfileUpdate }: UserProfileActionsProps) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    username: profile.username || '',
    email: profile.email || ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!user?.id) return;

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          username: editData.username,
          email: editData.email
        })
        .eq('id', user.id);

      if (error) {
        toast.error('Erro ao atualizar perfil');
        console.error('Error updating profile:', error);
      } else {
        toast.success('Perfil atualizado com sucesso!');
        setIsEditing(false);
        onProfileUpdate();
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Erro ao atualizar perfil');
    } finally {
      setIsLoading(false);
    }
  };

  const copyReferralCode = () => {
    if (profile.referral_code) {
      navigator.clipboard.writeText(profile.referral_code);
      toast.success(t('user.referrals.codeCopied'));
    }
  };

  const copyReferralLink = () => {
    if (profile.referral_code) {
      const link = `${window.location.origin}/?ref=${profile.referral_code}`;
      navigator.clipboard.writeText(link);
      toast.success(t('user.referrals.linkCopied'));
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{t('user.profile.title')}</CardTitle>
            {!isEditing ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit className="h-4 w-4 mr-1" />
                {t('user.profile.edit')}
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setIsEditing(false);
                    setEditData({
                      username: profile.username || '',
                      email: profile.email || ''
                    });
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  <Save className="h-4 w-4 mr-1" />
                  {t('user.profile.save')}
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="username">{t('user.profile.username')}</Label>
                <Input
                  id="username"
                  value={editData.username}
                  onChange={(e) => setEditData(prev => ({ ...prev, username: e.target.value }))}
                  placeholder={t('user.profile.usernamePlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">{t('user.profile.email')}</Label>
                <Input
                  id="email"
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder={t('user.profile.emailPlaceholder')}
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <Label>{t('user.profile.username')}</Label>
                <p className="text-sm text-muted-foreground">
                  {profile.username || t('user.profile.notSet')}
                </p>
              </div>
              <div>
                <Label>{t('user.profile.email')}</Label>
                <p className="text-sm text-muted-foreground">
                  {profile.email || t('user.profile.notSet')}
                </p>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('user.profile.referralProgram')}</CardTitle>
          <CardDescription>
            {t('user.profile.referralProgramDesc')}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>{t('user.profile.inviteCode')}</Label>
            <div className="flex gap-2">
              <Input
                value={profile.referral_code || ''}
                readOnly
                className="font-mono"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={copyReferralCode}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label>{t('user.profile.inviteLink')}</Label>
            <div className="flex gap-2">
              <Input
                value={`${window.location.origin}/?ref=${profile.referral_code || ''}`}
                readOnly
                className="text-xs"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={copyReferralLink}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="bg-muted p-3 rounded-lg">
            <p className="text-sm">
              <strong>{t('user.referrals.howItWorks')}</strong><br />
              • {t('user.referrals.bullet1')}<br />
              • {t('user.referrals.bullet2')}<br />
              • {t('user.referrals.bullet3')}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
