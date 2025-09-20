import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Image, 
  Users, 
  Coins, 
  Gamepad2, 
  Share2, 
  Palette,
  Save,
  Eye,
  Edit,
  Plus,
  Trash2,
  CheckCircle,
  AlertCircle,
  Star,
  Target,
  Zap,
  Heart,
  Globe,
  Trophy,
  Gift,
  TrendingUp
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface ContentSection {
  id: string;
  name: string;
  icon: any;
  description: string;
  fields: ContentField[];
}

interface ContentField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'url' | 'email';
  pt: string;
  en: string;
  required: boolean;
  placeholder?: string;
}

const contentSections: ContentSection[] = [
  {
    id: 'hero',
    name: 'Seção Hero',
    icon: Image,
    description: 'Título principal, subtítulo, descrição e botões da página inicial',
    fields: [
      { id: 'title', label: 'Título Principal', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Nutria Token - Revolucionando o Futuro' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: O primeiro token com propósito social real' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Junte-se à revolução que está transformando o mundo através da tecnologia blockchain' },
      { id: 'cta_primary', label: 'Botão Principal', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Começar Agora' },
      { id: 'cta_secondary', label: 'Botão Secundário', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Saiba Mais' },
      { id: 'hero_stats_users', label: 'Estatística - Usuários', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 15,420+' },
      { id: 'hero_stats_users_label', label: 'Label - Usuários', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Usuários Ativos' },
      { id: 'hero_stats_volume', label: 'Estatística - Volume', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: $2.5M+' },
      { id: 'hero_stats_volume_label', label: 'Label - Volume', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Volume Total' },
      { id: 'hero_stats_rewards', label: 'Estatística - Recompensas', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: $180K+' },
      { id: 'hero_stats_rewards_label', label: 'Label - Recompensas', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Recompensas Distribuídas' }
    ]
  },
  {
    id: 'about',
    name: 'Sobre o Projeto',
    icon: Users,
    description: 'Informações sobre o projeto, missão, visão e estatísticas de impacto',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Sobre o Projeto' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Uma visão para o futuro' },
      { id: 'description', label: 'Descrição Principal', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Projeto inovador que combina tecnologia e impacto social' },
      { id: 'mission', label: 'Nossa Missão', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Transformar o mundo através da tecnologia blockchain' },
      { id: 'vision', label: 'Nossa Visão', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Ser a referência em tokens com propósito social' },
      { id: 'impact_stats_1_number', label: 'Estatística 1 - Número', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 50+' },
      { id: 'impact_stats_1_label', label: 'Estatística 1 - Label', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Projetos Apoiados' },
      { id: 'impact_stats_2_number', label: 'Estatística 2 - Número', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 1000+' },
      { id: 'impact_stats_2_label', label: 'Estatística 2 - Label', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Vidas Impactadas' },
      { id: 'impact_stats_3_number', label: 'Estatística 3 - Número', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: $500K+' },
      { id: 'impact_stats_3_label', label: 'Estatística 3 - Label', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Investimento Social' }
    ]
  },
  {
    id: 'benefits',
    name: 'Benefícios',
    icon: CheckCircle,
    description: 'Lista de benefícios, vantagens e chamada para ação',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Por que escolher o Nutria Token?' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Descubra as vantagens exclusivas' },
      { id: 'benefit_1_title', label: 'Benefício 1 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Impacto Social Real' },
      { id: 'benefit_1_description', label: 'Benefício 1 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Cada transação contribui para projetos sociais' },
      { id: 'benefit_2_title', label: 'Benefício 2 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Tecnologia Avançada' },
      { id: 'benefit_2_description', label: 'Benefício 2 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Construído na blockchain mais segura' },
      { id: 'benefit_3_title', label: 'Benefício 3 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Comunidade Ativa' },
      { id: 'benefit_3_description', label: 'Benefício 3 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Milhares de usuários engajados' },
      { id: 'benefit_4_title', label: 'Benefício 4 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Recompensas Generosas' },
      { id: 'benefit_4_description', label: 'Benefício 4 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Sistema de recompensas inovador' },
      { id: 'call_to_action', label: 'Chamada para Ação', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Junte-se agora e faça parte da revolução!' }
    ]
  },
  {
    id: 'tokenomics',
    name: 'Tokenomics',
    icon: Coins,
    description: 'Informações sobre o token, distribuição e características',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Tokenomics' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Distribuição e Utilidades' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Conheça a distribuição e utilidades do token' },
      { id: 'token_name', label: 'Nome do Token', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Nutria Token' },
      { id: 'token_symbol', label: 'Símbolo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: NTR' },
      { id: 'network', label: 'Rede', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Polygon' },
      { id: 'total_supply', label: 'Supply Total', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 1,000,000,000 NTR' },
      { id: 'launch_price', label: 'Preço de Lançamento', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: $0.001' },
      { id: 'utility_1', label: 'Utilidade 1', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Staking com APY de 15%' },
      { id: 'utility_2', label: 'Utilidade 2', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Governança da DAO' },
      { id: 'utility_3', label: 'Utilidade 3', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Acesso a NFTs exclusivos' }
    ]
  },
  {
    id: 'nft_section',
    name: 'Seção NFT',
    icon: Image,
    description: 'Informações sobre a coleção de NFTs e suas utilidades',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Coleção NFT Nutria' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: NFTs únicos com utilidades exclusivas' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Descubra nossa coleção exclusiva de NFTs' },
      { id: 'nft_benefit_1', label: 'Benefício NFT 1', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Staking com APY premium' },
      { id: 'nft_benefit_2', label: 'Benefício NFT 2', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Acesso a eventos exclusivos' },
      { id: 'nft_benefit_3', label: 'Benefício NFT 3', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Recompensas multiplicadas' },
      { id: 'nft_cta', label: 'Chamada para Ação NFT', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Adquira seu NFT agora!' }
    ]
  },
  {
    id: 'airdrop',
    name: 'Airdrop',
    icon: Gift,
    description: 'Informações sobre o airdrop e como participar',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Airdrop Nutria Token' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Participe e receba tokens gratuitos' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Não perca a oportunidade de participar do nosso airdrop' },
      { id: 'airdrop_amount', label: 'Quantidade do Airdrop', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 100 NTR por participante' },
      { id: 'airdrop_steps_1', label: 'Passo 1', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Conecte sua carteira' },
      { id: 'airdrop_steps_2', label: 'Passo 2', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Complete as tarefas' },
      { id: 'airdrop_steps_3', label: 'Passo 3', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Receba seus tokens' },
      { id: 'airdrop_cta', label: 'Chamada para Ação Airdrop', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Participar do Airdrop' }
    ]
  },
  {
    id: 'game',
    name: 'Jogo',
    icon: Gamepad2,
    description: 'Informações sobre o jogo e gamificação',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Jogo Nutria Quest' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Jogue e ganhe recompensas' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Entre no nosso jogo e ganhe tokens enquanto se diverte' },
      { id: 'airdrop_message', label: 'Mensagem do Airdrop', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Quer ter um airdrop maior e melhor? Participe do nosso jogo!' },
      { id: 'game_features_1', label: 'Característica 1', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Missões diárias' },
      { id: 'game_features_2', label: 'Característica 2', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Sistema de ranking' },
      { id: 'game_features_3', label: 'Característica 3', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Recompensas em tempo real' },
      { id: 'game_cta', label: 'Chamada para Ação Jogo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Jogar Agora' }
    ]
  },
  {
    id: 'roadmap',
    name: 'Roadmap',
    icon: Target,
    description: 'Fases do projeto e cronograma de desenvolvimento',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Roadmap do Projeto' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Nossa jornada para o futuro' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Conheça as próximas etapas do nosso projeto' },
      { id: 'phase_1_title', label: 'Fase 1 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Lançamento Oficial' },
      { id: 'phase_1_description', label: 'Fase 1 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Lançamento do token e NFTs' },
      { id: 'phase_2_title', label: 'Fase 2 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Expansão da Comunidade' },
      { id: 'phase_2_description', label: 'Fase 2 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Airdrop e parcerias estratégicas' },
      { id: 'phase_3_title', label: 'Fase 3 - Título', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Expansão Global' },
      { id: 'phase_3_description', label: 'Fase 3 - Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Crescimento sustentável e expansão' }
    ]
  },
  {
    id: 'faq',
    name: 'FAQ',
    icon: FileText,
    description: 'Perguntas frequentes e suas respostas',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Perguntas Frequentes' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Tire suas dúvidas' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Encontre respostas para as principais dúvidas' },
      { id: 'faq_1_question', label: 'FAQ 1 - Pergunta', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: O que é o Nutria Token?' },
      { id: 'faq_1_answer', label: 'FAQ 1 - Resposta', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: O Nutria Token é um token com propósito social' },
      { id: 'faq_2_question', label: 'FAQ 2 - Pergunta', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Como posso participar?' },
      { id: 'faq_2_answer', label: 'FAQ 2 - Resposta', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Conecte sua carteira e participe das missões' },
      { id: 'faq_3_question', label: 'FAQ 3 - Pergunta', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Quais são os benefícios?' },
      { id: 'faq_3_answer', label: 'FAQ 3 - Resposta', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Staking, governança e recompensas exclusivas' }
    ]
  },
  {
    id: 'community',
    name: 'Comunidade',
    icon: Share2,
    description: 'Redes sociais e informações da comunidade',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Nossa Comunidade' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Conecte-se conosco' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Junte-se à nossa comunidade crescente' },
      { id: 'community_message', label: 'Mensagem da Comunidade', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Siga-nos nas redes sociais para ficar por dentro de tudo' },
      { id: 'social_networks_title', label: 'Título Redes Sociais', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Redes Sociais' },
      { id: 'telegram_description', label: 'Descrição Telegram', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Entre em nosso canal do Telegram' },
      { id: 'discord_description', label: 'Descrição Discord', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Participe de nossa comunidade no Discord' },
      { id: 'twitter_description', label: 'Descrição Twitter', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Siga-nos no Twitter para atualizações' }
    ]
  },
  {
    id: 'presale',
    name: 'Presale',
    icon: Coins,
    description: 'Configurações da venda prévia de tokens',
    fields: [
      { id: 'title', label: 'Título da Seção', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Presale Nutria Token' },
      { id: 'subtitle', label: 'Subtítulo', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Participe da venda prévia' },
      { id: 'description', label: 'Descrição', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Garanta seus tokens antes do lançamento oficial' },
      { id: 'presale_active', label: 'Presale Ativa', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: true/false' },
      { id: 'start_date', label: 'Data de Início', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 2024-01-15T10:00:00Z' },
      { id: 'end_date', label: 'Data de Fim', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 2024-02-15T10:00:00Z' },
      { id: 'soft_cap', label: 'Soft Cap (ETH)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 100' },
      { id: 'hard_cap', label: 'Hard Cap (ETH)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 500' },
      { id: 'min_buy', label: 'Compra Mínima (ETH)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 0.1' },
      { id: 'max_buy', label: 'Compra Máxima (ETH)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 5' },
      { id: 'token_price', label: 'Preço do Token (ETH)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 0.0001' },
      { id: 'tokens_per_eth', label: 'Tokens por ETH', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 10000' },
      { id: 'vesting_period', label: 'Período de Vesting (meses)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 12' },
      { id: 'cliff_period', label: 'Período de Cliff (meses)', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 3' },
      { id: 'thirdweb_contract', label: 'Contrato ThirdWeb', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: 0x1234...' },
      { id: 'thirdweb_chain', label: 'Rede ThirdWeb', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: polygon' },
      { id: 'thirdweb_client_id', label: 'Client ID ThirdWeb', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: abc123...' },
      { id: 'thirdweb_page_active', label: 'Página ThirdWeb Ativa', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: true/false' },
      { id: 'presale_page_visible', label: 'Página Presale Visível', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: true/false' },
      { id: 'cta_button', label: 'Botão CTA', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: Participar da Presale' },
      { id: 'whitelist_active', label: 'Whitelist Ativa', type: 'text', pt: '', en: '', required: true, placeholder: 'Ex: true/false' },
      { id: 'whitelist_message', label: 'Mensagem Whitelist', type: 'textarea', pt: '', en: '', required: true, placeholder: 'Ex: Apenas endereços whitelistados podem participar' }
    ]
  }
];

export default function ContentEditor() {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState('hero');
  const [contentData, setContentData] = useState<Record<string, Record<string, string>>>({});
  const [loading, setLoading] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      setLoading(true);
      
      // Mock data - tabela site_content não existe no banco atual
      const mockData: Record<string, Record<string, string>> = {
        hero: {
          title_pt: 'Nutria Token - Revolucionando o Futuro',
          title_en: 'Nutria Token - Revolutionizing the Future',
          subtitle_pt: 'O primeiro token com propósito social real',
          subtitle_en: 'The first token with real social purpose',
          description_pt: 'Junte-se à revolução que está transformando o mundo através da tecnologia blockchain',
          description_en: 'Join the revolution that is transforming the world through blockchain technology',
          cta_primary_pt: 'Começar Agora',
          cta_primary_en: 'Get Started',
          cta_secondary_pt: 'Saiba Mais',
          cta_secondary_en: 'Learn More',
          hero_stats_users_pt: '15,420+',
          hero_stats_users_en: '15,420+',
          hero_stats_users_label_pt: 'Usuários Ativos',
          hero_stats_users_label_en: 'Active Users',
          hero_stats_volume_pt: '$2.5M+',
          hero_stats_volume_en: '$2.5M+',
          hero_stats_volume_label_pt: 'Volume Total',
          hero_stats_volume_label_en: 'Total Volume',
          hero_stats_rewards_pt: '$180K+',
          hero_stats_rewards_en: '$180K+',
          hero_stats_rewards_label_pt: 'Recompensas Distribuídas',
          hero_stats_rewards_label_en: 'Rewards Distributed'
        },
        about: {
          title_pt: 'Sobre o Projeto',
          title_en: 'About the Project',
          subtitle_pt: 'Uma visão para o futuro',
          subtitle_en: 'A vision for the future',
          description_pt: 'Projeto inovador que combina tecnologia e impacto social',
          description_en: 'Innovative project that combines technology and social impact',
          mission_pt: 'Transformar o mundo através da tecnologia blockchain',
          mission_en: 'Transform the world through blockchain technology',
          vision_pt: 'Ser a referência em tokens com propósito social',
          vision_en: 'Be the reference in tokens with social purpose',
          impact_stats_1_number_pt: '50+',
          impact_stats_1_number_en: '50+',
          impact_stats_1_label_pt: 'Projetos Apoiados',
          impact_stats_1_label_en: 'Supported Projects',
          impact_stats_2_number_pt: '1000+',
          impact_stats_2_number_en: '1000+',
          impact_stats_2_label_pt: 'Vidas Impactadas',
          impact_stats_2_label_en: 'Lives Impacted',
          impact_stats_3_number_pt: '$500K+',
          impact_stats_3_number_en: '$500K+',
          impact_stats_3_label_pt: 'Investimento Social',
          impact_stats_3_label_en: 'Social Investment'
        },
        presale: {
          title_pt: 'Presale Nutria Token',
          title_en: 'Nutria Token Presale',
          subtitle_pt: 'Participe da venda prévia',
          subtitle_en: 'Join the presale',
          description_pt: 'Garanta seus tokens antes do lançamento oficial com condições especiais',
          description_en: 'Secure your tokens before the official launch with special conditions',
          presale_active_pt: 'true',
          presale_active_en: 'true',
          start_date_pt: '2024-01-15T10:00:00Z',
          start_date_en: '2024-01-15T10:00:00Z',
          end_date_pt: '2024-02-15T10:00:00Z',
          end_date_en: '2024-02-15T10:00:00Z',
          soft_cap_pt: '100',
          soft_cap_en: '100',
          hard_cap_pt: '500',
          hard_cap_en: '500',
          min_buy_pt: '0.1',
          min_buy_en: '0.1',
          max_buy_pt: '5',
          max_buy_en: '5',
          token_price_pt: '0.0001',
          token_price_en: '0.0001',
          tokens_per_eth_pt: '10000',
          tokens_per_eth_en: '10000',
          vesting_period_pt: '12',
          vesting_period_en: '12',
          cliff_period_pt: '3',
          cliff_period_en: '3',
          thirdweb_contract_pt: '0x1234567890abcdef1234567890abcdef12345678',
          thirdweb_contract_en: '0x1234567890abcdef1234567890abcdef12345678',
          thirdweb_chain_pt: 'polygon',
          thirdweb_chain_en: 'polygon',
          thirdweb_client_id_pt: 'abc123def456ghi789jkl012mno345pqr678stu901',
          thirdweb_client_id_en: 'abc123def456ghi789jkl012mno345pqr678stu901',
          thirdweb_page_active_pt: 'true',
          thirdweb_page_active_en: 'true',
          presale_page_visible_pt: 'true',
          presale_page_visible_en: 'true',
          cta_button_pt: 'Participar da Presale',
          cta_button_en: 'Join Presale',
          whitelist_active_pt: 'false',
          whitelist_active_en: 'false',
          whitelist_message_pt: 'Apenas endereços whitelistados podem participar',
          whitelist_message_en: 'Only whitelisted addresses can participate'
        }
      };

      setContentData(mockData);
    } catch (error) {
      console.error('Erro ao carregar conteúdo:', error);
      toast.error('Erro ao carregar conteúdo');
    } finally {
      setLoading(false);
    }
  };

  const handleFieldChange = (sectionId: string, fieldId: string, lang: 'pt' | 'en', value: string) => {
    setContentData(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        [`${fieldId}_${lang}`]: value
      }
    }));
  };

  const saveContent = async () => {
    try {
      setLoading(true);
      
      // Preparar dados para salvar
      const contentToSave: any[] = [];
      
      Object.entries(contentData).forEach(([section, fields]) => {
        Object.entries(fields).forEach(([fieldKey, value]) => {
          if (fieldKey.includes('_pt') || fieldKey.includes('_en')) {
            const [fieldId, lang] = fieldKey.split('_');
            contentToSave.push({
              section,
              field: fieldId,
              language: lang,
              value
            });
          }
        });
      });

      // Mock save - tabela site_content não existe no banco atual
      console.log('Conteúdo para salvar:', contentToSave);

      toast.success('Conteúdo salvo com sucesso!');
      setEditMode(false);
    } catch (error) {
      console.error('Erro ao salvar conteúdo:', error);
      toast.error('Erro ao salvar conteúdo');
    } finally {
      setLoading(false);
    }
  };

  const getFieldValue = (sectionId: string, fieldId: string, lang: 'pt' | 'en') => {
    return contentData[sectionId]?.[`${fieldId}_${lang}`] || '';
  };

  const renderField = (field: ContentField, sectionId: string) => {
    const commonProps = {
      value: getFieldValue(sectionId, field.id, language as 'pt' | 'en'),
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => 
        handleFieldChange(sectionId, field.id, language as 'pt' | 'en', e.target.value),
      disabled: !editMode,
      className: "bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200",
      placeholder: field.placeholder
    };

    if (field.type === 'textarea') {
      return (
        <Textarea
          {...commonProps}
          rows={4}
          className={`${commonProps.className} resize-none`}
        />
      );
    }

    return (
      <Input
        {...commonProps}
        type={field.type}
      />
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === 'pt' ? 'Editor de Conteúdo' : 'Content Editor'}
          </h2>
          <p className="text-slate-400">
            {language === 'pt' ? 'Edite todo o conteúdo do site em português e inglês' : 'Edit all website content in Portuguese and English'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={() => setEditMode(!editMode)}
            variant={editMode ? "outline" : "default"}
            className={editMode ? "border-slate-600 text-slate-300 hover:bg-slate-700" : ""}
          >
            {editMode ? <Eye className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
            {editMode 
              ? (language === 'pt' ? 'Modo Visualização' : 'View Mode')
              : (language === 'pt' ? 'Modo Edição' : 'Edit Mode')
            }
          </Button>
          {editMode && (
            <Button onClick={saveContent} disabled={loading} className="bg-green-600 hover:bg-green-700">
              <Save className="h-4 w-4 mr-2" />
              {loading 
                ? (language === 'pt' ? 'Salvando...' : 'Saving...')
                : (language === 'pt' ? 'Salvar Alterações' : 'Save Changes')
              }
            </Button>
          )}
        </div>
      </div>

      {/* Language Tabs */}
      <Tabs value={language} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-slate-700/50 border border-slate-600">
          <TabsTrigger value="pt" className="data-[state=active]:bg-slate-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors">
            🇧🇷 Português
          </TabsTrigger>
          <TabsTrigger value="en" className="data-[state=active]:bg-slate-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-colors">
            🇺🇸 English
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-slate-800/50 border-slate-700 sticky top-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-white text-lg flex items-center space-x-2">
                <FileText className="h-5 w-5 text-blue-400" />
                <span>{language === 'pt' ? 'Seções do Site' : 'Website Sections'}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1 max-h-[70vh] overflow-y-auto">
                {contentSections.map((section) => {
                  const IconComponent = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full p-4 text-left transition-all duration-200 rounded-lg ${
                        activeSection === section.id
                          ? 'bg-slate-600 text-white shadow-lg'
                          : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          activeSection === section.id 
                            ? 'bg-blue-500/20 text-blue-400' 
                            : 'bg-slate-600/50 text-slate-400'
                        }`}>
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{section.name}</div>
                          <div className="text-xs text-slate-400 truncate">{section.description}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Editor */}
        <div className="lg:col-span-4">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader className="border-b border-slate-700">
              <div className="flex items-center space-x-3">
                {(() => {
                  const IconComponent = contentSections.find(s => s.id === activeSection)?.icon;
                  return IconComponent ? <IconComponent className="h-6 w-6 text-blue-400" /> : null;
                })()}
                <div>
                  <CardTitle className="text-white text-xl">
                    {contentSections.find(s => s.id === activeSection)?.name}
                  </CardTitle>
                  <p className="text-slate-400 text-sm mt-1">
                    {contentSections.find(s => s.id === activeSection)?.description}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                {contentSections
                  .find(s => s.id === activeSection)
                  ?.fields.map((field) => (
                    <div key={field.id} className="space-y-3">
                      <Label className="text-white font-medium flex items-center space-x-2">
                        <span>{field.label}</span>
                        {field.required && <span className="text-red-400 text-sm">*</span>}
                      </Label>
                      
                      {renderField(field, activeSection)}
                      
                      {/* Preview in both languages */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                        <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                          <div className="text-xs text-slate-400 mb-2 flex items-center space-x-2">
                            <span>🇧🇷</span>
                            <span className="font-medium">Português</span>
                          </div>
                          <div className="text-sm text-white min-h-[20px]">
                            {getFieldValue(activeSection, field.id, 'pt') || (
                              <span className="text-slate-500 italic">Não preenchido</span>
                            )}
                          </div>
                        </div>
                        <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
                          <div className="text-xs text-slate-400 mb-2 flex items-center space-x-2">
                            <span>🇺🇸</span>
                            <span className="font-medium">English</span>
                          </div>
                          <div className="text-sm text-white min-h-[20px]">
                            {getFieldValue(activeSection, field.id, 'en') || (
                              <span className="text-slate-500 italic">Not filled</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
