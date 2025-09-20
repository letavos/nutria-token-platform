
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/contexts/LanguageContext';
import { User, Settings, LogOut, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function normalizeUsername(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed.username === 'string') {
          return parsed.username;
        }
      } catch {
        return null;
      }
    }
    return trimmed;
  }
  if (value && typeof value === 'object') {
    try {
      const obj = value as any;
      if (typeof obj.username === 'string') {
        return obj.username;
      }
    } catch {}
  }
  return null;
}

export function UserDropdown() {
  const { user, signOut, isAdmin } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleNavigation = () => {
    // Sempre vai para o dashboard
    // Para admins: mostra conteúdo administrativo
    // Para usuários normais: mostra conteúdo do usuário
    navigate('/dashboard');
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const getInitials = () => {
    const raw = user?.user_metadata?.username as unknown;
    const normalized = normalizeUsername(raw);
    const username = normalized;
    const email = user?.email;

    if (username && username.length > 0) return username.charAt(0).toUpperCase();
    if (email && typeof email === 'string' && email.length > 0) return email.charAt(0).toUpperCase();
    return t('user.dropdown.userFallback').charAt(0).toUpperCase();
  };

  const getDisplayName = () => {
    const raw = user?.user_metadata?.username as unknown;
    const normalized = normalizeUsername(raw);
    if (normalized && typeof normalized === 'string') {
      return normalized;
    }
    return t('user.dropdown.userFallback');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-gradient-to-r from-green-400 to-yellow-400 text-slate-900 font-semibold">
              {getInitials()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-slate-800 border-slate-700" align="end">
        <div className="flex items-center justify-start gap-2 p-2">
          <div className="flex flex-col space-y-1 leading-none">
            <p className="font-medium text-slate-200">
              {getDisplayName()}
            </p>
            <p className="text-xs text-slate-400 truncate w-40">
              {user?.email}
            </p>
          </div>
        </div>
        <DropdownMenuSeparator className="bg-slate-600" />
        <DropdownMenuItem onClick={handleNavigation} className="text-slate-200 hover:bg-slate-700">
          <User className="mr-2 h-4 w-4" />
          {t('user.dropdown.dashboard')}
        </DropdownMenuItem>
        {isAdmin && (
          <DropdownMenuItem onClick={handleNavigation} className="text-slate-200 hover:bg-slate-700">
            <Shield className="mr-2 h-4 w-4" />
            {t('user.dropdown.adminPanel')}
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator className="bg-slate-600" />
        <DropdownMenuItem onClick={handleSignOut} className="text-red-400 hover:bg-slate-700">
          <LogOut className="mr-2 h-4 w-4" />
          {t('auth.logout')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
