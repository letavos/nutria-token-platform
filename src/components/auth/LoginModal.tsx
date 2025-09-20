
import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import { Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoginModal({ open, onOpenChange }: LoginModalProps) {
  const { signIn, signUp } = useAuth();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  
  // Form states
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ 
    email: '', 
    password: '', 
    username: '', 
    referralCode: '' 
  });

  // Check for referral code in URL when modal opens
  useEffect(() => {
    if (open) {
      const urlParams = new URLSearchParams(window.location.search);
      const refCode = urlParams.get('ref');
      if (refCode) {
        setSignupData(prev => ({ ...prev, referralCode: refCode }));
        setActiveTab('signup'); // Switch to signup tab when referral code is present
        toast.info(`${t('auth.referralApplied')} ${refCode}`);
      }
    }
  }, [open]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error(t('auth.fillAllFields'));
      return;
    }

    setLoading(true);
    try {
      const { error } = await signIn(loginData.email, loginData.password);
      if (error) {
        toast.error(error.message || t('auth.loginError'));
      } else {
        toast.success(t('auth.loginSuccess'));
        onOpenChange(false);
        setLoginData({ email: '', password: '' });
      }
    } catch (error) {
      toast.error(t('auth.unexpectedError'));
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupData.email || !signupData.password || !signupData.username) {
      toast.error(t('auth.fillRequiredFields'));
      return;
    }

    if (signupData.password.length < 6) {
      toast.error(t('auth.passwordMinLength'));
      return;
    }

    setLoading(true);
    try {
      // Create user with metadata including referral code
      const { error } = await signUp(
        signupData.email, 
        signupData.password, 
        signupData.username,
        signupData.referralCode || undefined
      );
      
      if (error) {
        toast.error(error.message || t('auth.signupError'));
      } else {
        toast.success(t('auth.signupSuccess'));
        onOpenChange(false);
        setSignupData({ email: '', password: '', username: '', referralCode: '' });
      }
    } catch (error) {
      toast.error(t('auth.unexpectedError'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-slate-900 dark:bg-slate-900 bg-white border-slate-700 dark:border-slate-700 border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">
            Nutria Token
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-slate-800 dark:bg-slate-800 bg-gray-100">
            <TabsTrigger value="login" className="data-[state=active]:bg-slate-700 dark:data-[state=active]:bg-slate-700 data-[state=active]:bg-gray-200">
              <LogIn className="w-4 h-4 mr-2" />
              {t('auth.login')}
            </TabsTrigger>
            <TabsTrigger value="signup" className="data-[state=active]:bg-slate-700 dark:data-[state=active]:bg-slate-700 data-[state=active]:bg-gray-200">
              <UserPlus className="w-4 h-4 mr-2" />
              {t('auth.signup')}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-4 mt-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">{t('auth.email')}</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder={t('auth.emailPlaceholder')}
                  value={loginData.email}
                  onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-slate-800 dark:bg-slate-800 bg-gray-50 border-slate-600 dark:border-slate-600 border-gray-300 text-white dark:text-white text-gray-900 placeholder:text-slate-400 dark:placeholder:text-slate-400 placeholder:text-gray-500"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="login-password">{t('auth.password')}</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('auth.passwordPlaceholder')}
                    value={loginData.password}
                    onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                    className="bg-slate-800 dark:bg-slate-800 bg-gray-50 border-slate-600 dark:border-slate-600 border-gray-300 text-white dark:text-white text-gray-900 placeholder:text-slate-400 dark:placeholder:text-slate-400 placeholder:text-gray-500 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4 text-slate-400" /> : <Eye className="h-4 w-4 text-slate-400" />}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                disabled={loading}
              >
                {loading ? t('common.loading') + '...' : t('auth.loginButton')}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup" className="space-y-4 mt-6">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-username">{t('auth.username')} *</Label>
                <Input
                  id="signup-username"
                  type="text"
                  placeholder={t('auth.usernamePlaceholder')}
                  value={signupData.username}
                  onChange={(e) => setSignupData(prev => ({ ...prev, username: e.target.value }))}
                  className="bg-slate-800 dark:bg-slate-800 bg-gray-50 border-slate-600 dark:border-slate-600 border-gray-300 text-white dark:text-white text-gray-900 placeholder:text-slate-400 dark:placeholder:text-slate-400 placeholder:text-gray-500"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email">{t('auth.email')} *</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder={t('auth.emailPlaceholder')}
                  value={signupData.email}
                  onChange={(e) => setSignupData(prev => ({ ...prev, email: e.target.value }))}
                  className="bg-slate-800 dark:bg-slate-800 bg-gray-50 border-slate-600 dark:border-slate-600 border-gray-300 text-white dark:text-white text-gray-900 placeholder:text-slate-400 dark:placeholder:text-slate-400 placeholder:text-gray-500"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signup-password">{t('auth.password')} *</Label>
                <div className="relative">
                  <Input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t('auth.passwordMinLength')}
                    value={signupData.password}
                    onChange={(e) => setSignupData(prev => ({ ...prev, password: e.target.value }))}
                    className="bg-slate-800 dark:bg-slate-800 bg-gray-50 border-slate-600 dark:border-slate-600 border-gray-300 text-white dark:text-white text-gray-900 placeholder:text-slate-400 dark:placeholder:text-slate-400 placeholder:text-gray-500 pr-10"
                    required
                    minLength={6}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4 text-slate-400" /> : <Eye className="h-4 w-4 text-slate-400" />}
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-referral">{t('auth.referralCode')}</Label>
                <Input
                  id="signup-referral"
                  type="text"
                  placeholder={t('auth.referralCodePlaceholder')}
                  value={signupData.referralCode}
                  onChange={(e) => setSignupData(prev => ({ ...prev, referralCode: e.target.value }))}
                  className="bg-slate-800 dark:bg-slate-800 bg-gray-50 border-slate-600 dark:border-slate-600 border-gray-300 text-white dark:text-white text-gray-900 placeholder:text-slate-400 dark:placeholder:text-slate-400 placeholder:text-gray-500"
                />
                {signupData.referralCode && (
                  <p className="text-xs text-green-400 dark:text-green-400 text-green-600">
                    ✓ {t('auth.referralApplied')} {signupData.referralCode}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                disabled={loading}
              >
                {loading ? t('common.loading') + '...' : t('auth.signupButton')}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
