
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Search, 
  Filter,
  Shield,
  UserCheck,
  UserX,
  Crown,
  User,
  Mail,
  Calendar,
  TrendingUp
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'moderator' | 'admin';
  status: 'active' | 'suspended' | 'banned';
  created_at: string;
  last_login?: string;
  referral_count: number;
  total_points: number;
}

const roleOptions = [
  { value: 'user', label: 'Usuário', label_en: 'User', color: 'bg-blue-500' },
  { value: 'moderator', label: 'Moderador', label_en: 'Moderator', color: 'bg-orange-500' },
  { value: 'admin', label: 'Administrador', label_en: 'Administrator', color: 'bg-red-500' }
];

const statusOptions = [
  { value: 'active', label: 'Ativo', label_en: 'Active', color: 'bg-green-500' },
  { value: 'suspended', label: 'Suspenso', label_en: 'Suspended', color: 'bg-yellow-500' },
  { value: 'banned', label: 'Banido', label_en: 'Banned', color: 'bg-red-500' }
];

export default function UserManager() {
  const { language } = useLanguage();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter, statusFilter]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      
      // Carregar perfis de usuário
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('*');

      if (profilesError) throw profilesError;

      // Carregar dados de referência
      const { data: referrals, error: referralsError } = await supabase
        .from('referrals')
        .select('referrer_id');

      if (referralsError) throw referralsError;

      // Combinar dados
      const usersWithData = profiles?.map(profile => {
        const referralCount = referrals?.filter(r => r.referrer_id === profile.id).length || 0;

        return {
          id: profile.id,
          username: profile.username || 'Sem nome',
          email: profile.email || 'Sem email',
          role: 'user' as const, // Campo não existe no banco, usando padrão
          status: 'active' as const, // Campo não existe no banco, usando padrão
          created_at: profile.created_at,
          last_login: undefined, // Campo não existe no banco
          referral_count: referralCount,
          total_points: profile.total_points || 0
        };
      }) || [];

      setUsers(usersWithData);
    } catch (error) {
      console.error('Erro ao carregar usuários:', error);
      toast.error('Erro ao carregar usuários');
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = [...users];

    // Filtro por busca
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por role
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    // Filtro por status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(user => user.status === statusFilter);
    }

    setFilteredUsers(filtered);
  };

  const updateUserRole = async (userId: string, newRole: string) => {
    // Campo role não existe no banco atual
    toast.info('Funcionalidade de role não disponível no banco atual');
  };

  const updateUserStatus = async (userId: string, newStatus: string) => {
    // Campo status não existe no banco atual
    toast.info('Funcionalidade de status não disponível no banco atual');
  };

  const getRoleInfo = (role: string) => {
    return roleOptions.find(r => r.value === role) || roleOptions[0];
  };

  const getStatusInfo = (status: string) => {
    return statusOptions.find(s => s.value === status) || statusOptions[0];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getStats = () => {
    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.status === 'active').length;
    const adminUsers = users.filter(u => u.role === 'admin').length;
    const totalReferrals = users.reduce((sum, user) => sum + user.referral_count, 0);

    return { totalUsers, activeUsers, adminUsers, totalReferrals };
  };

  const stats = getStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === 'pt' ? 'Gerenciar Usuários' : 'Manage Users'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' 
              ? 'Gerencie usuários, permissões e status da plataforma' 
              : 'Manage users, permissions and platform status'
            }
          </p>
        </div>
        <Button onClick={loadUsers} disabled={loading}>
          <Users className="h-4 w-4 mr-2" />
          {loading ? 'Carregando...' : 'Recarregar'}
        </Button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Total de Usuários' : 'Total Users'}
                </p>
                <p className="text-3xl font-bold text-blue-400">{stats.totalUsers}</p>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-full">
                <Users className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Usuários Ativos' : 'Active Users'}
                </p>
                <p className="text-3xl font-bold text-green-400">{stats.activeUsers}</p>
              </div>
              <div className="p-3 bg-green-500/20 rounded-full">
                <UserCheck className="h-6 w-6 text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Administradores' : 'Administrators'}
                </p>
                <p className="text-3xl font-bold text-red-400">{stats.adminUsers}</p>
              </div>
              <div className="p-3 bg-red-500/20 rounded-full">
                <Crown className="h-6 w-6 text-red-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-800/50 border-slate-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  {language === 'pt' ? 'Total Referências' : 'Total Referrals'}
                </p>
                <p className="text-3xl font-bold text-purple-400">{stats.totalReferrals}</p>
              </div>
              <div className="p-3 bg-purple-500/20 rounded-full">
                <TrendingUp className="h-6 w-6 text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg">
            {language === 'pt' ? 'Filtros e Busca' : 'Filters and Search'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Buscar' : 'Search'}
              </Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={language === 'pt' ? 'Nome ou email...' : 'Name or email...'}
                  className="pl-10 bg-slate-700 border-slate-600 text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Função' : 'Role'}
              </Label>
          <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
            </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="all">
                    {language === 'pt' ? 'Todas as funções' : 'All roles'}
                  </SelectItem>
                  {roleOptions.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {language === 'pt' ? role.label : role.label_en}
                    </SelectItem>
                  ))}
            </SelectContent>
          </Select>
        </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Status' : 'Status'}
              </Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="all">
                    {language === 'pt' ? 'Todos os status' : 'All statuses'}
                  </SelectItem>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {language === 'pt' ? status.label : status.label_en}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
      </div>

            <div className="space-y-2">
              <Label className="text-white text-sm">
                {language === 'pt' ? 'Resultados' : 'Results'}
              </Label>
              <div className="p-2 bg-slate-700 rounded-md text-center">
                <span className="text-white font-medium">
                  {filteredUsers.length} / {users.length}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Usuários */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white text-lg">
            {language === 'pt' ? 'Lista de Usuários' : 'User List'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Usuário' : 'User'}
                  </th>
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Função' : 'Role'}
                  </th>
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Status' : 'Status'}
                  </th>
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Referências' : 'Referrals'}
                  </th>
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Pontos' : 'Points'}
                  </th>
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Cadastro' : 'Registration'}
                  </th>
                  <th className="text-left p-3 text-slate-300 font-medium">
                    {language === 'pt' ? 'Ações' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody>
        {filteredUsers.map((user) => {
                  const roleInfo = getRoleInfo(user.role);
                  const statusInfo = getStatusInfo(user.status);

          return (
                    <tr key={user.id} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                      <td className="p-3">
                        <div>
                          <div className="font-medium text-white">{user.username}</div>
                          <div className="text-sm text-slate-400">{user.email}</div>
                        </div>
                      </td>
                      
                      <td className="p-3">
                        <Select
                          value={user.role}
                          onValueChange={(value) => updateUserRole(user.id, value)}
                        >
                          <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-700 border-slate-600">
                            {roleOptions.map((role) => (
                              <SelectItem key={role.value} value={role.value}>
                                <div className="flex items-center space-x-2">
                                  <div className={`w-2 h-2 rounded-full ${role.color}`} />
                                  <span>{language === 'pt' ? role.label : role.label_en}</span>
                      </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      
                      <td className="p-3">
                        <Select
                          value={user.status}
                          onValueChange={(value) => updateUserStatus(user.id, value)}
                        >
                          <SelectTrigger className="w-32 bg-slate-700 border-slate-600 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-700 border-slate-600">
                            {statusOptions.map((status) => (
                              <SelectItem key={status.value} value={status.value}>
                                <div className="flex items-center space-x-2">
                                  <div className={`w-2 h-2 rounded-full ${status.color}`} />
                                  <span>{language === 'pt' ? status.label : status.label_en}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      
                      <td className="p-3">
                        <div className="text-center">
                          <div className="text-white font-medium">{user.referral_count}</div>
                          <div className="text-xs text-slate-400">
                            {language === 'pt' ? 'referências' : 'referrals'}
                          </div>
                        </div>
                      </td>
                      
                      <td className="p-3">
                        <div className="text-center">
                          <div className="text-white font-medium">{user.total_points.toLocaleString()}</div>
                          <div className="text-xs text-slate-400">
                            {language === 'pt' ? 'pontos' : 'points'}
                      </div>
                    </div>
                      </td>
                      
                      <td className="p-3">
                        <div className="text-sm text-slate-400">
                          {formatDate(user.created_at)}
                      </div>
                      </td>
                      
                      <td className="p-3">
                        <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                            className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                            <User className="h-3 w-3" />
                      </Button>
                  </div>
                      </td>
                    </tr>
          );
        })}
              </tbody>
            </table>
      </div>

      {filteredUsers.length === 0 && (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-400">
                {language === 'pt' 
                  ? 'Nenhum usuário encontrado com os filtros aplicados' 
                  : 'No users found with the applied filters'
                }
              </p>
        </div>
      )}
        </CardContent>
      </Card>
    </div>
  );
}
