import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    // Navigation
    'nav.home': 'Início',
    'nav.about': 'Sobre',
    'nav.benefits': 'Benefícios',
    'nav.tokenomics': 'Tokenomics',
    'nav.nft': 'NFT',
    'nav.nfts': 'NFTs',
    'nav.airdrop': 'Airdrop',
    'nav.game': 'Jogo',
    'nav.roadmap': 'Roadmap',
    'nav.community': 'Comunidade',
    'nav.faq': 'FAQ',
    'nav.presale': 'Pré-venda',
    'nav.whitepaper': 'Whitepaper',
    'nav.thirdweb': 'Presale',
    
    // Authentication
    'auth.logout': 'Sair',
    'auth.register': 'Registrar',
    'auth.dashboard': 'Dashboard',
    
    // User Dropdown
    'user.dropdown.dashboard': 'Dashboard',
    'user.dropdown.adminPanel': 'Painel Admin',
    'user.dropdown.userFallback': 'Usuário',
    'user.dropdown.settings': 'Configurações',
    'user.dropdown.logout': 'Sair',
    
    // Hero Section
    'hero.title': 'Nutria',
    'hero.subtitle': 'O token que alimenta o futuro.',
    'hero.description': 'Uma criptomoeda com propósito: combater a fome, enquanto você participa de um ecossistema com NFTs, jogo e recompensas.',
    'hero.cta.primary': 'Participar do Airdrop',
    'hero.cta.secondary': 'Ver Whitepaper',
    
    // About Section
    'about.title': 'Sobre o Projeto',
    'about.subtitle': 'Inovação e tecnologia',
    'about.description': 'O Nutria é mais que uma criptomoeda - é um movimento de transformação social. Parte de nossas taxas e lucros são destinados a ONGs de combate à fome, criando um impacto real no mundo.',
    'about.mission': 'Nossa Missão',
    'about.missionDesc': 'Criar o primeiro ecossistema de criptomoeda que combina tecnologia, entretenimento e impacto social para construir um futuro onde ninguém passe fome.',
    'about.vision': 'Nossa Visão',
    'about.visionText': 'Ser a principal plataforma de tokens utilitários, conectando pessoas ao futuro das finanças digitais.',
    
    // About Impact & Features
    'about.impact.real': 'Impacto Social Real',
    'about.impact.realDesc': 'Cada transação contribui diretamente para o combate à fome mundial através de parcerias com ONGs verificadas.',
    'about.community': 'Comunidade Engajada',
    'about.communityDesc': 'Uma comunidade global unida pelo propósito de criar um mundo melhor através da tecnologia blockchain.',
    'about.transparency': 'Transparência Total',
    'about.transparencyDesc': 'Todas as doações e impactos são rastreados publicamente na blockchain, garantindo transparência completa.',
    
    // About Impact Statistics
    'about.impact.donations': 'Doações para ONGs',
    'about.impact.community': 'Comunidade Global',
    'about.impact.countries': 'Países Impactados',
    'about.impact.transparency': 'Transparência',
    
    // Benefits Section
    'benefits.title': 'Por que escolher Nutria Token?',
    'benefits.subtitle': 'Vantagens exclusivas',
    
    // Benefits Items
    'benefits.hunger': 'Combate à Fome',
    'benefits.hunger.desc': 'Parte de nossas taxas são destinadas a ONGs de combate à fome, criando impacto social real.',
    'benefits.lowCost': 'Baixo Custo',
    'benefits.lowCost.desc': 'Transações com taxas mínimas, tornando o Nutria acessível para todos.',
    'benefits.rewards': 'Sistema de Recompensas',
    'benefits.rewards.desc': 'Ganhe tokens completando missões, participando da comunidade e jogando.',
    'benefits.gamification': 'Gamificação',
    'benefits.gamification.desc': 'Aprenda sobre criptomoedas de forma divertida através de jogos e desafios.',
    'benefits.nfts': 'Coleção NFT Exclusiva',
    'benefits.nfts.desc': 'Acesse NFTs únicos e colecionáveis com benefícios especiais na plataforma.',
    'benefits.governance': 'Governança Comunitária',
    'benefits.governance.desc': 'Participe das decisões importantes do projeto através do sistema de votação.',
    'benefits.included': 'Incluído',
    
    // FAQ Section
    'faq.title': 'Perguntas Frequentes',
    'faq.subtitle': 'Tire suas dúvidas',
    'faq.description': 'Encontre respostas para as perguntas mais comuns sobre o projeto Nutria.',
    
    // FAQ Categories
    'faq.aboutProject': 'Sobre o Projeto',
    'faq.tokenEconomy': 'Economia do Token',
    'faq.nftsGame': 'NFTs e Jogo',
    'faq.securityTrust': 'Segurança e Confiança',
    
    // FAQ About Project
    'faq.whatIsNutria': 'O que é o Nutria?',
    'faq.whatIsNutriaAnswer': 'Nutria é um projeto de criptomoeda com foco em combater a fome mundial através de doações transparentes e tecnologia blockchain.',
    'faq.howFightHunger': 'Como o Nutria combate a fome?',
    'faq.howFightHungerAnswer': 'Utilizamos uma porcentagem dos tokens para doações diretas a organizações de combate à fome, com transparência total na blockchain.',
    'faq.differenceOtherCrypto': 'Qual a diferença para outras criptomoedas?',
    'faq.differenceOtherCryptoAnswer': 'Nutria é focado em impacto social real, com doações verificáveis e um ecossistema gamificado que incentiva a participação.',
    
    // FAQ Token Economy
    'faq.totalSupply': 'Qual o supply total de NTR?',
    'faq.totalSupplyAnswer': 'O supply total é de 1 bilhão de tokens NTR, com distribuição transparente e programada ao longo do tempo.',
    'faq.audited': 'Os smart contracts são auditados?',
    'faq.auditedAnswer': 'Sim, todos os smart contracts passaram por auditorias de segurança rigorosas antes do lançamento.',
    'faq.howBuyNTR': 'Como comprar tokens NTR?',
    'faq.howBuyNTRAnswer': 'NTR pode ser comprado em DEXs como Uniswap e PancakeSwap, ou através do nosso airdrop gratuito.',
    'faq.stakingExists': 'Existe sistema de staking?',
    'faq.stakingExistsAnswer': 'Sim, o staking estará disponível para holders de NFTs, oferecendo recompensas em NTR.',
    
    // FAQ NFTs and Game
    'faq.howManyNFTs': 'Quantos NFTs existem?',
    'faq.howManyNFTsAnswer': 'Existem 16.200 NFTs únicos com diferentes raridades, desde Common até Supreme.',
    'faq.howGameWorks': 'Como funciona o jogo?',
    'faq.howGameWorksAnswer': 'Nutria Tap é um jogo de tapping onde você pode ganhar tokens NTR completando missões e desafios diários.',
    'faq.nftUtilities': 'Quais as utilidades dos NFTs?',
    'faq.nftUtilitiesAnswer': 'NFTs oferecem acesso a staking, governança, bônus no jogo e conteúdo exclusivo.',
    'faq.playWithoutNFTs': 'Posso jogar sem NFTs?',
    'faq.playWithoutNFTsAnswer': 'Sim, o jogo é gratuito para todos, mas NFTs oferecem vantagens e bônus especiais.',
    
    // FAQ Security and Trust
    'faq.verifyDonations': 'Como verificar as doações?',
    'faq.verifyDonationsAnswer': 'Todas as doações são registradas na blockchain e podem ser verificadas publicamente através dos smart contracts.',
    'faq.projectLicense': 'Qual a licença do projeto?',
    'faq.projectLicenseAnswer': 'Nutria é um projeto open-source com licença MIT, permitindo transparência total do código.',
    'faq.governance': 'Como funciona a governança?',
    'faq.governanceAnswer': 'Holders de NFTs podem participar de votações sobre o futuro do projeto e direcionamento das doações.',
    
    // FAQ Support
    'faq.notFoundAnswer': 'Não encontrou sua resposta?',
    'faq.supportReady': 'Nossa equipe está pronta para ajudar! Entre em contato conosco através dos canais oficiais.',
    'faq.speakTelegram': 'Falar no Telegram',
    'faq.joinDiscord': 'Entrar no Discord',
    
    // Tokenomics Section
    'tokenomics.title': 'Tokenomics',
    'tokenomics.description': 'Distribuição transparente e equilibrada dos tokens Nutria para criar um ecossistema sustentável.',
    'tokenomics.name': 'Nome do Token',
    'tokenomics.symbol': 'Símbolo',
    'tokenomics.network': 'Rede Polygon',
    'tokenomics.supply': 'Supply Total',
    'tokenomics.distribution': 'Distribuição de Tokens',
    'tokenomics.totalSupply': 'Supply Total',
    
    // Tokenomics Distribution
    'tokenomics.airdrop': 'Airdrop',
    'tokenomics.airdropDesc': 'Distribuição gratuita para a comunidade inicial e early adopters.',
    'tokenomics.presale': 'Pré-venda',
    'tokenomics.presaleDesc': 'Tokens disponíveis para compra durante a fase de pré-venda.',
    'tokenomics.socialCause': 'Causa Social',
    'tokenomics.socialCauseDesc': 'Direcionado para ONGs de combate à fome e impacto social.',
    'tokenomics.initialLiquidity': 'Liquidez Inicial',
    'tokenomics.initialLiquidityDesc': 'Reservado para pools de liquidez e estabilidade do preço.',
    'tokenomics.marketingPartnerships': 'Marketing & Parcerias',
    'tokenomics.marketingPartnershipsDesc': 'Fundos para estratégias de marketing e parcerias estratégicas.',
    'tokenomics.developmentMaintenance': 'Desenvolvimento & Manutenção',
    'tokenomics.developmentMaintenanceDesc': 'Fundos para desenvolvimento contínuo da plataforma e produtos.',
    'tokenomics.teamAdvisors': 'Equipe & Advisors',
    'tokenomics.teamAdvisorsDesc': 'Alocação para equipe do projeto e conselheiros estratégicos.',
    
    // Key Highlights
    'tokenomics.socialImpact': 'Impacto Social',
    'tokenomics.liquidityLabel': 'Liquidez',
    'tokenomics.launchPrice': 'Preço de Lançamento',
    
    // NFT Section
    'nft.title': 'Coleção NFT',
    'nft.subtitle': 'NFTs únicos com utilidades exclusivas',
    'nft.description': 'Nossa coleção de NFTs oferece benefícios exclusivos, incluindo bonus de airdrop e acesso a funcionalidades especiais.',
    'nft.viewCollection': 'Ver Coleção',
    'nft.mintNow': 'Mintar Agora',
    'nft.stats.total': 'Total de NFTs',
    'nft.stats.rarities': 'Raridades',
    'nft.stats.utilities': 'Utilidades',
    'nft.stats.onchain': 'On-Chain',
    'nft.normal': 'Comum',
    'nft.rare': 'Raro',
    'nft.epic': 'Épico',
    'nft.legendary': 'Lendário',
    'nft.mythic': 'Mítico',
    'nft.supreme': 'Supremo',
    
    // NFT Utilities
    'nft.utility.staking': 'Staking',
    'nft.utility.vip': 'Acesso VIP',
    'nft.utility.game': 'Poderes no Jogo',
    'nft.utility.exclusive': 'Conteúdo Exclusivo',
    
    // NFT Phases System
    'nft.phases.title': 'Sistema de Fases NFT',
    'nft.phases.subtitle': '5 Fases + Fase Bônus com Sistema de Recompensas',
    'nft.phases.description': 'Cada NFT oferece 10% de bonus de airdrop. Colete todos os 5 NFTs para 50% de bonus e o NFT Supremo para 100% de bonus total!',
    'nft.phases.phase1': 'Fase 1',
    'nft.phases.phase2': 'Fase 2',
    'nft.phases.phase3': 'Fase 3',
    'nft.phases.phase4': 'Fase 4',
    'nft.phases.phase5': 'Fase 5',
    'nft.phases.bonus': 'Fase Bônus',
    'nft.phases.supply': '10.000 NFTs',
    'nft.phases.bonusPerNFT': '10% Bonus por NFT',
    'nft.phases.totalBonus': 'Bonus Total',
    'nft.phases.collect5': 'Colete 5 NFTs = 50% Bonus',
    'nft.phases.collect6': 'Colete 6 NFTs = 100% Bonus',
    'nft.phases.supreme': 'NFT Supremo',
    'nft.phases.supremeDesc': 'Gratuito para quem tiver os 5 NFTs anteriores',
    'nft.phases.totalSupply': 'Total: 50.000 NFTs + NFTs Supremo',
    'nft.phases.airdropBonus': 'Bonus de Airdrop',
    'nft.phases.airdropBonusDesc': 'Cada NFT aumenta seu bonus de airdrop em 10%',
    
    // Airdrop Section
    'airdrop.title': 'Airdrop Nutria',
    'airdrop.subtitle': 'Tokens gratuitos para a comunidade',
    'airdrop.description': 'Participe do nosso airdrop e receba tokens Nutria gratuitamente. Cadastre-se agora e faça parte da nossa comunidade.',
    
    // Airdrop Status
    'airdrop.phase1Active': 'Fase 1 Ativa',
    'airdrop.participate': 'Participar do Airdrop',
    
    // Airdrop Steps
    'airdrop.howToParticipate': 'Como Participar',
    'airdrop.step': 'Passo',
    'airdrop.createWallet': 'Criar Carteira',
    'airdrop.createWalletDesc': 'Configure sua carteira EVM para receber os tokens.',
    'airdrop.followSocial': 'Seguir Redes Sociais',
    'airdrop.followSocialDesc': 'Siga nossas redes sociais para ficar por dentro das novidades.',
    'airdrop.completeQuests': 'Completar Missões',
    'airdrop.completeQuestsDesc': 'Execute tarefas simples e ganhe pontos extras.',
    'airdrop.inviteFriends': 'Convidar Amigos',
    'airdrop.inviteFriendsDesc': 'Convide amigos e ganhe bônus por cada indicação.',
    
    // Airdrop Phases
    'airdrop.phases': 'Fases do Airdrop',
    'airdrop.phase1': 'Fase 1',
    'airdrop.phase2': 'Fase 2',
    'airdrop.phase3': 'Fase 3',
    'airdrop.phase4': 'Fase 4',
    'airdrop.phase5': 'Fase 5',
    'airdrop.bonus': 'Bônus',
    'airdrop.active': 'Ativa',
    'airdrop.comingSoon': 'Em Breve',
    'airdrop.planned': 'Planejada',
    'airdrop.special': 'Especial',
    
    // Airdrop Rewards
    'airdrop.rewardsEstimate': 'Estimativa de Recompensas',
    'airdrop.minNTR': 'Mínimo NTR',
    'airdrop.maxNTR': 'Máximo NTR',
    'airdrop.basicParticipation': 'Participação Básica',
    'airdrop.referralBonus': 'Bônus por Indicação',
    'airdrop.questsBonus': 'Bônus por Missões',
    'airdrop.earlyAdopterBonus': 'Bônus Early Adopter',
    
    // Airdrop Stats
    'airdrop.participants': 'Participantes',
    'airdrop.distributed': 'NTR Distribuídos',
    'airdrop.countries': 'Países',
    'airdrop.valueDistributed': 'Valor Distribuído',
    
    // Game Section
    'game.title': 'Nutria Game',
    'game.subtitle': 'Jogue e ganhe tokens',
    'game.description': 'Um jogo divertido onde você pode ganhar tokens Nutria completando missões e desafios.',
    
    // Game Status
    'game.comingSoon': 'Em Breve',
    'game.airdropMessage': 'Quer ter um airdrop maior e melhor? Participe do nosso jogo!',
    
    // Game Actions
    'game.playNow': 'Jogar Agora',
    'game.openTelegram': 'Abrir Telegram',
    
    // Game Features
    'game.freeGame': 'Jogo Gratuito',
    'game.freeGameDesc': 'Jogue gratuitamente e ganhe tokens reais.',
    'game.earnTokens': 'Ganhe Tokens',
    'game.earnTokensDesc': 'Cada ação no jogo gera tokens NTR.',
    'game.upgradesSkins': 'Upgrades e Skins',
    'game.upgradesSkinsDesc': 'Personalize sua nutria com upgrades únicos.',
    'game.dailyChallenges': 'Desafios Diários',
    'game.dailyChallengesDesc': 'Complete missões diárias para bônus extras.',
    
    // Game Stats
    'game.gameStats': 'Estatísticas do Jogo',
    'game.activePlayers': 'Jogadores Ativos',
    'game.tokensDistributed': 'Tokens Distribuídos',
    'game.globalRanking': 'Ranking Global',
    'game.monthlyGrowth': 'Crescimento Mensal',
    
    // Game System
    'game.upgradeSystem': 'Sistema de Upgrades',
    'game.basicNutria': 'Nutria Básica',
    'game.goldenNutria': 'Nutria Dourada',
    'game.diamondNutria': 'Nutria Diamante',
    'game.legendaryNutria': 'Nutria Lendária',
    'game.free': 'Grátis',
    'game.multiplier': 'Multiplicador',
    'game.level': 'Nível',
    
    // Game Challenges
    'game.dailyChallenge': 'Desafio Diário',
    'game.earn1000taps': 'Faça 1000 taps para ganhar',
    
    // Game Gameplay
    'game.gameplayStyle': 'Estilo de Jogabilidade',
    'game.gameplayDesc': 'Jogo casual de tapping com mecânicas simples e recompensas generosas.',
    
    // Roadmap Section
    'roadmap.title': 'Roadmap',
    'roadmap.description': 'Nossa jornada para construir um ecossistema sustentável e transparente.',
    
    // Roadmap Phases
    'roadmap.phase1': 'Lançamento e Fundação',
    'roadmap.phase2': 'Crescimento da Comunidade',
    'roadmap.phase3': 'Expansão e Parcerias',
    'roadmap.phase4': 'Gaming e Integração',
    'roadmap.phase5': 'Impacto Social e Sustentabilidade',
    
    // Roadmap Status
    'roadmap.completed': 'completed',
    'roadmap.current': 'current',
    'roadmap.upcoming': 'upcoming',
    'roadmap.planned': 'planned',
    'roadmap.future': 'future',
    
    // Roadmap Dates
    'roadmap.q1': 'Q1 2024',
    'roadmap.q2': 'Q2 2024',
    'roadmap.q3': 'Q3 2024',
    'roadmap.q4': 'Q4 2024',
    'roadmap.year2025': '2025',
    
    // Roadmap Descriptions
    'roadmap.phase1Desc': 'Fundação do projeto com lançamento do token e estabelecimento da infraestrutura básica.',
    'roadmap.phase2Desc': 'Foco no crescimento da comunidade e distribuição inicial de tokens via airdrop.',
    'roadmap.phase3Desc': 'Expansão para novos mercados e estabelecimento de parcerias estratégicas.',
    'roadmap.phase4Desc': 'Lançamento do jogo oficial e integração com plataformas externas.',
    'roadmap.phase5Desc': 'Implementação do programa de impacto social e consolidação do ecossistema.',
    
    // Roadmap Progress
    'roadmap.phase1Complete': 'Fase 1 Concluída',
    'roadmap.phase2Current': 'Fase 2 Atual',
    'roadmap.roadmapActive': 'Roadmap Ativo',
    'roadmap.phasesPlanned': 'Fases Planejadas',
    
    // Common
    'common.loading': 'Carregando...',
    'common.error': 'Erro',
    'common.success': 'Sucesso',
    'common.save': 'Salvar',
    'common.cancel': 'Cancelar',
    'common.edit': 'Editar',
    'common.delete': 'Excluir',
    'common.confirm': 'Confirmar',
    'common.close': 'Fechar',
    'common.back': 'Voltar',
    'common.next': 'Próximo',
    'common.previous': 'Anterior',
    'common.search': 'Buscar',
    'common.filter': 'Filtrar',
    'common.all': 'Todos',
    'common.none': 'Nenhum',
    'common.yes': 'Sim',
    'common.no': 'Não',
    'common.ok': 'OK',
    'common.points': 'pontos',
    'common.missions': 'Missões',
    'common.ranking': 'Ranking',
    'common.referrals': 'Referências',
    'common.daily': 'Diário',
    'common.completed': 'Concluído',
    'common.inProgress': 'Em Progresso',
    'common.pending': 'Pendente',
    'common.you': 'você',
    'common.noMissions': 'Nenhuma missão disponível',
    'common.checkBackLater': 'Volte mais tarde para novas missões',
    'common.noRanking': 'Nenhum ranking disponível',
    'common.beFirstToEarn': 'Seja o primeiro a ganhar pontos!',
    'common.wallet': 'Carteira',
    'common.profile': 'Perfil',
    'common.dashboard': 'Dashboard',
    'common.user': 'Usuário',
    
    // Dashboard
    'dashboard.welcome': 'Bem-vindo',
    'dashboard.subtitle': 'Gerencie seus pontos, missões e referências',
    'dashboard.stats.ranking': 'Ranking',
    'dashboard.stats.totalPoints': 'Total de Pontos',
    'dashboard.stats.references': 'Referências',
    'dashboard.stats.completedMissions': 'Missões Concluídas',
    'dashboard.stats.yourRanking': 'Sua Posição',
    'dashboard.tabs.points': 'Pontos',
    'dashboard.tabs.missions': 'Missões',
    'dashboard.tabs.referrals': 'Referências',
    'dashboard.tabs.ranking': 'Ranking',
    'dashboard.tabs.profile': 'Perfil',
    
    // User Profile
    'user.profile.title': 'Perfil do Usuário',
    'user.profile.edit': 'Editar Perfil',
    'user.profile.save': 'Salvar Alterações',
    'user.profile.username': 'Nome de Usuário',
    'user.profile.usernamePlaceholder': 'Digite seu nome de usuário',
    'user.profile.email': 'Email',
    'user.profile.emailPlaceholder': 'Digite seu email',
    'user.profile.notSet': 'Não definido',
    'user.profile.referralProgram': 'Programa de Referência',
    'user.profile.referralProgramDesc': 'Convide amigos e ganhe pontos!',
    'user.profile.inviteCode': 'Código de Convite',
    'user.profile.inviteLink': 'Link de Convite',
    
    // User Referrals
    'user.referrals.statsTotal': 'Total de Referências',
    'user.referrals.statsPoints': 'Pontos por Referência',
    'user.referrals.statsActive': 'Referências Ativas',
    'user.referrals.yourInviteCode': 'Seu Código de Convite',
    'user.referrals.codeLabel': 'Código de Referência',
    'user.referrals.linkLabel': 'Link de Convite',
    'user.referrals.shareTwitter': 'Compartilhar no Twitter',
    'user.referrals.shareTelegram': 'Compartilhar no Telegram',
    'user.referrals.shareWhatsApp': 'Compartilhar no WhatsApp',
    'user.referrals.codeCopied': 'Código copiado!',
    'user.referrals.linkCopied': 'Link copiado!',
    'user.referrals.shareText': 'Junte-se ao Nutria Token usando meu código:',
    'user.referrals.howItWorks': 'Como funciona:',
    'user.referrals.bullet1': 'Compartilhe seu código com amigos',
    'user.referrals.bullet2': 'Eles se cadastram usando seu código',
    'user.referrals.bullet3': 'Você ganha 100 pontos por referência',
    'user.referrals.bullet4': 'Eles ganham 50 pontos de bônus',
    'user.referrals.referredUsersTitle': 'Usuários Referenciados',
    'user.referrals.referredAt': 'Referenciado em',
    'user.referrals.noneTitle': 'Nenhuma referência ainda',
    'user.referrals.noneSubtitle': 'Compartilhe seu código para começar a ganhar pontos!',
    
    // Dashboard Points Section
    'dashboard.pointsSection.totalPoints': 'Total de Pontos',
    'dashboard.pointsSection.thisWeek': 'Esta Semana',
    'dashboard.pointsSection.today': 'Hoje',
    'dashboard.pointsSection.pointsOrigin': 'Origem dos Pontos',
    'dashboard.pointsSection.missions': 'Missões',
    'dashboard.pointsSection.referrals': 'Referências',
    'dashboard.pointsSection.temporalProgress': 'Progresso Temporal',
    'dashboard.pointsSection.thisMonth': 'Este Mês',
    'dashboard.pointsSection.recentTransactions': 'Transações Recentes',
    
    // Community Section
    'community.title': 'Comunidade',
    'community.joinVibrant': 'Junte-se à nossa comunidade vibrante e seja parte da revolução que está mudando o mundo através da blockchain.',
    'community.socialNetworks': 'Redes Sociais',
    'community.dailyUpdates': 'Atualizações diárias e anúncios oficiais',
    'community.communityChat': 'Chat da comunidade e suporte',
    'community.gamerCommunity': 'Comunidade gamer e discussões técnicas',
    'community.allImportantLinks': 'Todos os links importantes em um lugar',
    'community.globalCommunity': 'Comunidade Global',
    'community.activeMembers': 'Membros Ativos',
    'community.support24': 'Suporte 24/7',
    'community.satisfactionRate': 'Taxa de Satisfação',
    'community.exclusiveContent': 'Conteúdo Exclusivo',
    'community.updatesAnalysis': 'Atualizações e Análises',
    'community.newsletter': 'Newsletter',
    'community.receiveBestUpdates': 'Receba as melhores atualizações, análises de mercado e oportunidades de airdrop diretamente no seu email.',
    'community.yourBestEmail': 'Seu melhor email',
    'community.subscribe': 'Inscrever-se',
    'community.subscriptionConfirmed': 'Inscrição Confirmada!',
    'community.thankYouJoining': 'Obrigado por se juntar à nossa comunidade!',
    'community.weeklyUpdates': 'Atualizações semanais do projeto',
    'community.earlyAccess': 'Acesso antecipado a novos recursos',
    'community.exclusiveAirdrops': 'Oportunidades exclusivas de airdrop',
    'community.marketAnalysis': 'Análises de mercado e insights',
    'community.officialWhitepaper': 'Whitepaper Oficial',
    'community.readTechnicalDocs': 'Leia nossa documentação técnica completa',
    
    // Footer
    'footer.description': 'Plataforma de gamificação Web3 com NFTs, missões e recompensas.',
    'footer.product': 'Produto',
    'footer.community': 'Comunidade',
    'footer.legal': 'Legal',
    'footer.terms': 'Termos de Uso',
    'footer.privacy': 'Política de Privacidade',
    'footer.cookies': 'Política de Cookies',
    'footer.support': 'Suporte',
    'footer.rights': 'Todos os direitos reservados.',
    'footer.quickLinks': 'Links Rápidos',
    'footer.settings': 'Configurações',
    'footer.language': 'Idioma',
    'footer.theme': 'Tema',
    'footer.dark': 'Escuro',
    'footer.light': 'Claro',
    
    // Terms & Privacy Pages
    'terms.title': 'Termos de Uso',
    'terms.lastUpdate': 'Última atualização: 1º de setembro de 2025',
    'terms.backToHome': 'Voltar ao Início',
    'terms.acceptance.title': '1. Aceitação dos Termos',
    'terms.acceptance.description': 'Ao acessar e usar esta plataforma, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concorda com qualquer parte destes termos, não deve usar nossos serviços.',
    'terms.service.title': '2. Descrição do Serviço',
    'terms.service.description': 'Nossa plataforma oferece:',
    'terms.service.points': 'Sistema de pontos e recompensas por completar missões',
    'terms.service.referral': 'Programa de referência para convidar novos usuários',
    'terms.service.ranking': 'Ranking competitivo entre usuários',
    'terms.service.wallet': 'Conexão com carteiras digitais para recompensas',
    'terms.service.nfts': 'Acesso a NFTs e conteúdo exclusivo',
    'terms.account.title': '3. Cadastro e Conta de Usuário',
    'terms.account.description': 'Para usar nossos serviços, você deve:',
    'terms.account.info': 'Fornecer informações precisas e atualizadas',
    'terms.account.security': 'Manter a segurança de sua conta e senha',
    'terms.account.notify': 'Notificar-nos imediatamente sobre qualquer uso não autorizado',
    'terms.account.responsibility': 'Ser responsável por todas as atividades em sua conta',
    'terms.points.title': '4. Sistema de Pontos e Recompensas',
    'terms.points.description': 'Nosso sistema funciona da seguinte forma:',
    'terms.points.earn': 'Pontos são ganhos completando missões e tarefas específicas',
    'terms.points.referral': 'Referências bem-sucedidas geram pontos bônus',
    'terms.points.exchange': 'Pontos podem ser trocados por recompensas conforme disponibilidade',
    'terms.points.adjust': 'Reservamo-nos o direito de ajustar o sistema de pontos',
    'terms.points.fraud': 'Atividades fraudulentas resultarão em perda de pontos e suspensão',
    'terms.referral.title': '5. Programa de Referência',
    'terms.referral.description': 'Ao participar do programa de referência:',
    'terms.referral.unique': 'Você recebe um código único para compartilhar',
    'terms.referral.earn': 'Ganhe pontos quando usuários se cadastram com seu código',
    'terms.referral.real': 'Referências devem ser de usuários reais e únicos',
    'terms.referral.prohibited': 'Proibimos spam, criação de contas falsas ou métodos enganosos',
    
    // Terms - Additional Sections
    'terms.wallet.title': '6. Carteira Digital',
    'terms.wallet.description': 'Para receber recompensas, você pode conectar uma carteira digital:',
    'terms.wallet.connection': 'Conexão segura com carteiras EVM compatíveis',
    'terms.wallet.verification': 'Verificação de propriedade através de assinatura',
    'terms.wallet.security': 'Sua chave privada nunca é acessada por nós',
    'terms.wallet.responsibility': 'Você é responsável pela segurança de sua carteira',
    
    'terms.nfts.title': '7. NFTs e Conteúdo Digital',
    'terms.nfts.description': 'Nossa plataforma oferece NFTs exclusivos:',
    'terms.nfts.ownership': 'NFTs são tokens únicos na blockchain',
    'terms.nfts.utilities': 'Cada NFT oferece utilidades específicas na plataforma',
    'terms.nfts.transfer': 'NFTs podem ser transferidos entre usuários',
    'terms.nfts.licensing': 'Licença de uso não comercial dos NFTs',
    
    'terms.prohibited.title': '8. Atividades Proibidas',
    'terms.prohibited.description': 'É estritamente proibido:',
    'terms.prohibited.spam': 'Envio de spam ou mensagens não solicitadas',
    'terms.prohibited.fraud': 'Criação de contas falsas ou múltiplas',
    'terms.prohibited.manipulation': 'Manipulação do sistema de pontos ou ranking',
    'terms.prohibited.illegal': 'Uso para atividades ilegais ou prejudiciais',
    
    'terms.suspension.title': '9. Suspensão e Banimento',
    'terms.suspension.description': 'Violações podem resultar em:',
    'terms.suspension.warning': 'Aviso e correção da violação',
    'terms.suspension.temporary': 'Suspensão temporária da conta',
    'terms.suspension.permanent': 'Banimento permanente da plataforma',
    'terms.suspension.appeal': 'Direito de apelação em 30 dias',
    
    'terms.modifications.title': '10. Modificações dos Termos',
    'terms.modifications.description': 'Reservamo-nos o direito de:',
    'terms.modifications.update': 'Atualizar estes termos a qualquer momento',
    'terms.modifications.notify': 'Notificar sobre mudanças significativas',
    'terms.modifications.continuation': 'Uso contínuo significa aceitação das mudanças',
    'terms.modifications.rejection': 'Rejeitar mudanças resulta em encerramento da conta',
    
    'terms.contact.title': '11. Contato e Suporte',
    'terms.contact.description': 'Para dúvidas sobre estes termos:',
    'terms.contact.email': 'Email: legal@nutria.com',
    'terms.contact.telegram': 'Telegram: @NutriaSupport',
    'terms.contact.discord': 'Discord: Nutria Community',
    'terms.contact.response': 'Resposta em até 48 horas úteis',
    
    // Privacy Page
    'privacy.title': 'Política de Privacidade',
    'privacy.lastUpdate': 'Última atualização: 1º de setembro de 2025',
    'privacy.collection.title': '1. Informações que Coletamos',
    'privacy.collection.provided': 'Informações Fornecidas por Você:',
    'privacy.collection.username': 'Nome de usuário e email ao se cadastrar',
    'privacy.collection.wallet': 'Endereço de carteira digital (opcional)',
    'privacy.collection.profile': 'Informações de perfil que você escolhe compartilhar',
    'privacy.collection.referral': 'Código de referência usado no cadastro',
    'privacy.collection.automatic': 'Informações Coletadas Automaticamente:',
    'privacy.collection.ip': 'Endereço IP e localização aproximada',
    'privacy.collection.device': 'Informações do dispositivo e navegador',
    'privacy.collection.pages': 'Páginas visitadas e tempo de uso',
    'privacy.collection.interactions': 'Interações com missões e conteúdo',
    'privacy.usage.title': '2. Como Usamos Suas Informações',
    'privacy.usage.description': 'Utilizamos suas informações para:',
    'privacy.usage.services': 'Fornecer e melhorar nossos serviços',
    'privacy.usage.missions': 'Processar missões e calcular pontos',
    'privacy.usage.referrals': 'Gerenciar programa de referências',
    'privacy.usage.notifications': 'Enviar notificações importantes sobre sua conta',
    'privacy.usage.fraud': 'Prevenir fraudes e abusos',
    'privacy.usage.analytics': 'Analisar uso da plataforma para melhorias',
    'privacy.usage.legal': 'Cumprir obrigações legais',
    'privacy.sharing.title': '3. Compartilhamento de Informações',
    'privacy.sharing.description': 'Não vendemos suas informações pessoais. Podemos compartilhar dados apenas nas seguintes situações:',
    'privacy.sharing.consent': 'Com seu consentimento: Quando você autoriza expressamente',
    'privacy.sharing.providers': 'Provedores de serviço: Empresas que nos ajudam a operar a plataforma',
    'privacy.sharing.legal': 'Obrigações legais: Quando exigido por lei ou processo legal',
    'privacy.sharing.protection': 'Proteção da plataforma: Para prevenir fraudes ou violações dos termos',
    'privacy.sharing.ranking': 'Ranking público: Posições no ranking podem ser visíveis (sem dados pessoais)',
    
    // Privacy - Additional Sections
    'privacy.security.title': '4. Segurança das Informações',
    'privacy.security.description': 'Implementamos medidas de segurança robustas:',
    'privacy.security.encryption': 'Criptografia de ponta a ponta para dados sensíveis',
    'privacy.security.access': 'Acesso restrito apenas a funcionários autorizados',
    'privacy.security.monitoring': 'Monitoramento contínuo de segurança',
    'privacy.security.breach': 'Notificação imediata em caso de violação',
    
    'privacy.retention.title': '5. Retenção de Dados',
    'privacy.retention.description': 'Mantemos suas informações pelo tempo necessário:',
    'privacy.retention.active': 'Contas ativas: Durante todo o período de uso',
    'privacy.retention.inactive': 'Contas inativas: Até 2 anos após último acesso',
    'privacy.retention.legal': 'Obrigações legais: Conforme exigido por lei',
    'privacy.retention.deletion': 'Exclusão: Solicitação de exclusão em 30 dias',
    
    'privacy.cookies.title': '6. Cookies e Tecnologias Similares',
    'privacy.cookies.description': 'Utilizamos cookies para melhorar sua experiência:',
    'privacy.cookies.essential': 'Cookies essenciais para funcionalidade básica',
    'privacy.cookies.analytics': 'Cookies de análise para melhorias do site',
    'privacy.cookies.preferences': 'Cookies de preferências para personalização',
    'privacy.cookies.control': 'Controle total sobre cookies através do painel',
    
    'privacy.thirdParty.title': '7. Serviços de Terceiros',
    'privacy.thirdParty.description': 'Alguns serviços são fornecidos por terceiros:',
    'privacy.thirdParty.analytics': 'Google Analytics para métricas do site',
    'privacy.thirdParty.payment': 'Processadores de pagamento para transações',
    'privacy.thirdParty.hosting': 'Serviços de hospedagem e infraestrutura',
    'privacy.thirdParty.privacy': 'Cada terceiro tem sua própria política de privacidade',
    
    'privacy.children.title': '8. Proteção de Menores',
    'privacy.children.description': 'Nossa plataforma não é destinada a menores de 13 anos:',
    'privacy.children.age': 'Verificação de idade durante o cadastro',
    'privacy.children.parental': 'Consentimento parental para menores de 18 anos',
    'privacy.children.removal': 'Remoção imediata de contas de menores',
    'privacy.children.reporting': 'Sistema de denúncia para violações',
    
    'privacy.international.title': '9. Transferências Internacionais',
    'privacy.international.description': 'Seus dados podem ser processados em diferentes países:',
    'privacy.international.standards': 'Adequação às leis de proteção de dados',
    'privacy.international.safeguards': 'Safeguards contratuais para proteção',
    'privacy.international.rights': 'Seus direitos permanecem os mesmos',
    'privacy.international.compliance': 'Conformidade com GDPR e outras leis',
    
    'privacy.rights.title': '10. Seus Direitos',
    'privacy.rights.description': 'Você tem os seguintes direitos:',
    'privacy.rights.access': 'Acessar todas as informações que temos sobre você',
    'privacy.rights.correction': 'Corrigir informações incorretas ou desatualizadas',
    'privacy.rights.deletion': 'Solicitar exclusão de seus dados pessoais',
    'privacy.rights.portability': 'Receber seus dados em formato portável',
    'privacy.rights.objection': 'Opor-se ao processamento de seus dados',
    
    'privacy.contact.title': '11. Contato e Exercício de Direitos',
    'privacy.contact.description': 'Para exercer seus direitos ou dúvidas:',
    'privacy.contact.dpo': 'Data Protection Officer: dpo@nutria.com',
    'privacy.contact.general': 'Email geral: privacy@nutria.com',
    'privacy.contact.response': 'Resposta em até 30 dias úteis',
    'privacy.contact.complaint': 'Direito de apresentar queixa à autoridade competente',
    
    // Footer Messages
    'terms.footer.message': 'Ao continuar usando nossa plataforma, você confirma que leu, entendeu e concorda com estes Termos de Uso.',
    'privacy.footer.message': 'Esta política descreve como protegemos e usamos suas informações. Seu uso da plataforma indica concordância com estas práticas.',
    
    // Cookie Consent Modal
    'cookies.title': 'Política de Cookies',
    'cookies.description': 'Usamos cookies e tecnologias similares para melhorar sua experiência, analisar o tráfego e personalizar conteúdo.',
    'cookies.essential.title': 'Cookies Essenciais',
    'cookies.essential.description': 'Necessários para o funcionamento básico do site',
    'cookies.essential.required': 'Obrigatório',
    'cookies.analytics.title': 'Cookies de Análise',
    'cookies.analytics.description': 'Nos ajudam a entender como você usa o site',
    'cookies.marketing.title': 'Cookies de Marketing',
    'cookies.marketing.description': 'Usados para personalizar anúncios e conteúdo',
    'cookies.acceptAll': 'Aceitar Todos',
    'cookies.acceptSelected': 'Aceitar Selecionados',
    'cookies.rejectAll': 'Rejeitar Todos',
    
    // Login Modal
    'auth.login': 'Entrar',
    'auth.signup': 'Cadastrar',
    'auth.email': 'Email',
    'auth.emailPlaceholder': 'Seu email',
    'auth.password': 'Senha',
    'auth.passwordPlaceholder': 'Sua senha',
    'auth.username': 'Nome de Usuário',
    'auth.usernamePlaceholder': 'Seu nome de usuário',
    'auth.referralCode': 'Código de Convite (opcional)',
    'auth.referralCodePlaceholder': 'Código de convite',
    'auth.loginButton': 'Entrar',
    'auth.signupButton': 'Criar Conta',
    'auth.forgotPassword': 'Esqueceu a senha?',
    'auth.alreadyHaveAccount': 'Já tem uma conta?',
    'auth.dontHaveAccount': 'Não tem uma conta?',
    'auth.fillAllFields': 'Preencha todos os campos',
    'auth.fillRequiredFields': 'Preencha todos os campos obrigatórios',
    'auth.passwordMinLength': 'A senha deve ter pelo menos 6 caracteres',
    'auth.loginError': 'Erro ao fazer login',
    'auth.signupError': 'Erro ao criar conta',
    'auth.unexpectedError': 'Erro inesperado',
    'auth.loginSuccess': 'Login realizado com sucesso!',
    'auth.signupSuccess': 'Conta criada com sucesso! Verifique seu email.',
    'auth.referralApplied': 'Código de convite aplicado:',
    
    // Presale Section
    'presale.title': 'Nutria Token Presale',
    'presale.subtitle': 'Participe da presale e garanta seus tokens',
    'presale.description': 'Participe da presale e garanta seus tokens com condições especiais antes do lançamento oficial.',
    
    // Presale Stats
    'presale.stats.totalRaised': 'Total Arrecadado',
    'presale.stats.participants': 'Participantes',
    'presale.stats.daysLeft': 'Dias Restantes',
    'presale.stats.progress': 'Progresso',
    'presale.stats.progressCompleted': 'concluído',
    
    // Presale Progress
    'presale.progress.title': 'Progresso da Presale',
    'presale.progress.raised': 'Arrecadado',
    'presale.progress.timeRemaining': 'Tempo Restante',
    
    // Token Selection
    'presale.tokens.title': 'Token de Pagamento',
    'presale.tokens.minBuy': 'Compra Mínima',
    'presale.tokens.maxBuy': 'Compra Máxima',
    
    // Presale Info
    'presale.info.title': 'Informações da Presale',
    'presale.info.softCap': 'Soft Cap',
    'presale.info.hardCap': 'Hard Cap',
    'presale.info.tokenPrice': 'Preço do Token',
    'presale.info.conversionRate': 'Taxa de Conversão',
    
    // Purchase Form
    'presale.form.title': 'Formulário de Compra',
    'presale.form.amount': 'Quantidade',
    'presale.form.total': 'Total',
    'presale.form.submit': 'Enviar',
    
    // Purchase Form Details
    'presale.purchase.title': 'Comprar Tokens NTR',
    'presale.purchase.amount': 'Quantidade',
    'presale.purchase.minMax': 'Mín: {min} | Máx: {max}',
    'presale.purchase.valueIn': 'Valor em {token}',
    'presale.purchase.tokensReceived': 'Tokens NTR Recebidos',
    'presale.purchase.totalTokens': 'Total de Tokens',
    'presale.purchase.buyNow': 'Comprar Agora',
    'presale.purchase.processing': 'Processando...',
    'presale.purchase.terms': 'Ao comprar, você concorda com nossos',
    'presale.purchase.termsLink': 'termos e condições',
    
    // Benefits
    'presale.benefits.title': 'Por que Participar?',
    'presale.benefits.discount': 'Preço com desconto exclusivo',
    'presale.benefits.secure': 'Tokens seguros e auditados',
    'presale.benefits.earlyAccess': 'Acesso antecipado ao projeto',
    'presale.benefits.limitedTime': 'Tempo limitado para participar',
    
    // Token Types
    'presale.tokens.usdc.name': 'Moeda USD',
    'presale.tokens.usdc.description': 'Stablecoin mais confiável e aceita globalmente',
    'presale.tokens.usdc.benefit1': 'Preço estável',
    'presale.tokens.usdc.benefit2': 'Aceito globalmente',
    'presale.tokens.usdc.benefit3': 'Baixa volatilidade',
    'presale.tokens.usdc.benefit4': 'Transações rápidas',
    
    'presale.tokens.usdt.name': 'Tether',
    'presale.tokens.usdt.description': 'Stablecoin líder em volume e liquidez',
    'presale.tokens.usdt.benefit1': 'Maior liquidez',
    'presale.tokens.usdt.benefit2': 'Aceito em todas as exchanges',
    'presale.tokens.usdt.benefit3': 'Preço estável',
    'presale.tokens.usdt.benefit4': 'Transações confiáveis',
    
    'presale.tokens.eth.name': 'Ethereum',
    'presale.tokens.eth.description': 'Criptomoeda nativa da rede Ethereum',
    'presale.tokens.eth.benefit1': 'Potencial de valorização',
    'presale.tokens.eth.benefit2': 'Rede mais segura',
    'presale.tokens.eth.benefit3': 'Maior aceitação',
    'presale.tokens.eth.benefit4': 'Ecosistema robusto',
    
    'presale.tokens.matic.name': 'Polygon',
    'presale.tokens.matic.description': 'Token nativo da rede Polygon',
    'presale.tokens.matic.benefit1': 'Taxas muito baixas',
    'presale.tokens.matic.benefit2': 'Transações ultra-rápidas',
    'presale.tokens.matic.benefit3': 'Compatível com Ethereum',
    'presale.tokens.matic.benefit4': 'Escalabilidade superior',
    
    // Error Messages
    'presale.error.notFound': 'Presale não encontrada',
    'presale.error.notAvailable': 'Página Presale não está disponível no momento. Redirecionando...'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.benefits': 'Benefits',
    'nav.tokenomics': 'Tokenomics',
    'nav.nft': 'NFT',
    'nav.nfts': 'NFTs',
    'nav.airdrop': 'Airdrop',
    'nav.game': 'Game',
    'nav.roadmap': 'Roadmap',
    'nav.community': 'Community',
    'nav.faq': 'FAQ',
    'nav.presale': 'Presale',
    'nav.whitepaper': 'Whitepaper',
    'nav.thirdweb': 'Presale',
    'auth.logout': 'Logout',
    'auth.register': 'Register',
    'auth.dashboard': 'Dashboard',
    'user.dropdown.dashboard': 'Dashboard',
    'user.dropdown.adminPanel': 'Admin Panel',
    'user.dropdown.userFallback': 'User',
    'user.dropdown.settings': 'Settings',
    'user.dropdown.logout': 'Logout',
    'hero.title': 'Nutria',
    'hero.subtitle': 'The token that feeds the future.',
    'hero.description': 'A cryptocurrency with purpose: fighting hunger, while you participate in an ecosystem with NFTs, games and rewards.',
    'hero.cta.primary': 'Join Airdrop',
    'hero.cta.secondary': 'View Whitepaper',
    'about.title': 'About the Project',
    'about.subtitle': 'Innovation and technology',
    'about.description': 'Nutria is more than a cryptocurrency - it is a social transformation movement. Part of our fees and profits are directed to hunger-fighting NGOs, creating real impact in the world.',
    'about.mission': 'Our Mission',
    'about.missionDesc': 'Create the first cryptocurrency ecosystem that combines technology, entertainment and social impact to build a future where no one goes hungry.',
    'about.vision': 'Our Vision',
    'about.visionText': 'To be the leading utility token platform, connecting people to the future of digital finance.',
    
    // About Impact & Features
    'about.impact.real': 'Real Social Impact',
    'about.impact.realDesc': 'Each transaction directly contributes to fighting world hunger through partnerships with verified NGOs.',
    'about.community': 'Engaged Community',
    'about.communityDesc': 'A global community united by the purpose of creating a better world through blockchain technology.',
    'about.transparency': 'Total Transparency',
    'about.transparencyDesc': 'All donations and impacts are publicly tracked on the blockchain, ensuring complete transparency.',
    
    // About Impact Statistics
    'about.impact.donations': 'Donations to NGOs',
    'about.impact.community': 'Global Community',
    'about.impact.countries': 'Countries Impacted',
    'about.impact.transparency': 'Transparency',
    'benefits.title': 'Why choose Nutria Token?',
    'benefits.subtitle': 'Exclusive advantages',
    
    // Benefits Items
    'benefits.hunger': 'Hunger Fighting',
    'benefits.hunger.desc': 'Part of our fees are directed to hunger-fighting NGOs, creating real social impact.',
    'benefits.lowCost': 'Low Cost',
    'benefits.lowCost.desc': 'Transactions with minimal fees, making Nutria accessible to everyone.',
    'benefits.rewards': 'Rewards System',
    'benefits.rewards.desc': 'Earn tokens by completing missions, participating in the community and playing.',
    'benefits.gamification': 'Gamification',
    'benefits.gamification.desc': 'Learn about cryptocurrencies in a fun way through games and challenges.',
    'benefits.nfts': 'Exclusive NFT Collection',
    'benefits.nfts.desc': 'Access unique and collectible NFTs with special benefits on the platform.',
    'benefits.governance': 'Community Governance',
    'benefits.governance.desc': 'Participate in important project decisions through the voting system.',
    'benefits.included': 'Included',
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Get your questions answered',
    'faq.description': 'Find answers to the most common questions about the Nutria project.',
    
    // FAQ Categories
    'faq.aboutProject': 'About the Project',
    'faq.tokenEconomy': 'Token Economy',
    'faq.nftsGame': 'NFTs and Game',
    'faq.securityTrust': 'Security and Trust',
    
    // FAQ About Project
    'faq.whatIsNutria': 'What is Nutria?',
    'faq.whatIsNutriaAnswer': 'Nutria is a cryptocurrency project focused on fighting world hunger through transparent donations and blockchain technology.',
    'faq.howFightHunger': 'How does Nutria fight hunger?',
    'faq.howFightHungerAnswer': 'We use a percentage of tokens for direct donations to hunger-fighting organizations, with total transparency on the blockchain.',
    'faq.differenceOtherCrypto': 'What\'s the difference from other cryptocurrencies?',
    'faq.differenceOtherCryptoAnswer': 'Nutria is focused on real social impact, with verifiable donations and a gamified ecosystem that encourages participation.',
    
    // FAQ Token Economy
    'faq.totalSupply': 'What is the total supply of NTR?',
    'faq.totalSupplyAnswer': 'The total supply is 1 billion NTR tokens, with transparent and scheduled distribution over time.',
    'faq.audited': 'Are the smart contracts audited?',
    'faq.auditedAnswer': 'Yes, all smart contracts have undergone rigorous security audits before launch.',
    'faq.howBuyNTR': 'How to buy NTR tokens?',
    'faq.howBuyNTRAnswer': 'NTR can be purchased on DEXs like Uniswap and PancakeSwap, or through our free airdrop.',
    'faq.stakingExists': 'Is there a staking system?',
    'faq.stakingExistsAnswer': 'Yes, staking will be available for NFT holders, offering NTR rewards.',
    
    // FAQ NFTs and Game
    'faq.howManyNFTs': 'How many NFTs exist?',
    'faq.howManyNFTsAnswer': 'There are 16,200 unique NFTs with different rarities, from Common to Supreme.',
    'faq.howGameWorks': 'How does the game work?',
    'faq.howGameWorksAnswer': 'Nutria Tap is a tapping game where you can earn NTR tokens by completing missions and daily challenges.',
    'faq.nftUtilities': 'What are the NFT utilities?',
    'faq.nftUtilitiesAnswer': 'NFTs provide access to staking, governance, in-game bonuses, and exclusive content.',
    'faq.playWithoutNFTs': 'Can I play without NFTs?',
    'faq.playWithoutNFTsAnswer': 'Yes, the game is free for everyone, but NFTs offer advantages and special bonuses.',
    
    // FAQ Security and Trust
    'faq.verifyDonations': 'How to verify donations?',
    'faq.verifyDonationsAnswer': 'All donations are recorded on the blockchain and can be publicly verified through smart contracts.',
    'faq.projectLicense': 'What is the project license?',
    'faq.projectLicenseAnswer': 'Nutria is an open-source project with MIT license, allowing total transparency of the code.',
    'faq.governance': 'How does governance work?',
    'faq.governanceAnswer': 'NFT holders can participate in votes about the project\'s future and donation direction.',
    
    // FAQ Support
    'faq.notFoundAnswer': 'Didn\'t find your answer?',
    'faq.supportReady': 'Our team is ready to help! Contact us through official channels.',
    'faq.speakTelegram': 'Talk on Telegram',
    'faq.joinDiscord': 'Join Discord',
    'tokenomics.title': 'Tokenomics',
    'tokenomics.description': 'Transparent and balanced distribution of Nutria tokens to create a sustainable ecosystem.',
    'tokenomics.name': 'Token Name',
    'tokenomics.symbol': 'Symbol',
    'tokenomics.network': 'Network Polygon',
    'tokenomics.supply': 'Total Supply',
    'tokenomics.distribution': 'Token Distribution',
    'tokenomics.totalSupply': 'Total Supply',
    
    // Tokenomics Distribution
    'tokenomics.airdrop': 'Airdrop',
    'tokenomics.airdropDesc': 'Free distribution for the initial community and early adopters.',
    'tokenomics.presale': 'Presale',
    'tokenomics.presaleDesc': 'Tokens available for purchase during the presale phase.',
    'tokenomics.socialCause': 'Social Cause',
    'tokenomics.socialCauseDesc': 'Directed to hunger-fighting NGOs and social impact.',
    'tokenomics.initialLiquidity': 'Initial Liquidity',
    'tokenomics.initialLiquidityDesc': 'Reserved for liquidity pools and price stability.',
    'tokenomics.marketingPartnerships': 'Marketing & Partnerships',
    'tokenomics.marketingPartnershipsDesc': 'Funds for marketing strategies and strategic partnerships.',
    'tokenomics.developmentMaintenance': 'Development & Maintenance',
    'tokenomics.developmentMaintenanceDesc': 'Funds for continuous platform and product development.',
    'tokenomics.teamAdvisors': 'Team & Advisors',
    'tokenomics.teamAdvisorsDesc': 'Allocation for project team and strategic advisors.',
    
    // Key Highlights
    'tokenomics.socialImpact': 'Social Impact',
    'tokenomics.liquidityLabel': 'Liquidity',
    'tokenomics.launchPrice': 'Launch Price',
    'nft.title': 'NFT Collection',
    'nft.subtitle': 'Unique NFTs with exclusive utilities',
    'nft.description': 'Our NFT collection offers exclusive benefits, including airdrop bonuses and access to special features.',
    'nft.viewCollection': 'View Collection',
    'nft.mintNow': 'Mint Now',
    'nft.stats.total': 'Total NFTs',
    'nft.stats.rarities': 'Rarities',
    'nft.stats.utilities': 'Utilities',
    'nft.stats.onchain': 'On-Chain',
    'nft.normal': 'Common',
    'nft.rare': 'Rare',
    'nft.epic': 'Epic',
    'nft.legendary': 'Legendary',
    'nft.mythic': 'Mythic',
    'nft.supreme': 'Supreme',
    
    // NFT Utilities
    'nft.utility.staking': 'Staking',
    'nft.utility.vip': 'VIP Access',
    'nft.utility.game': 'Game Powers',
    'nft.utility.exclusive': 'Exclusive Content',
    
    // NFT Phases System
    'nft.phases.title': 'NFT Phases System',
    'nft.phases.subtitle': '5 Phases + Bonus Phase with Reward System',
    'nft.phases.description': 'Each NFT offers 10% airdrop bonus. Collect all 5 NFTs for 50% bonus and the Supreme NFT for 100% total bonus!',
    'nft.phases.phase1': 'Phase 1',
    'nft.phases.phase2': 'Phase 2',
    'nft.phases.phase3': 'Phase 3',
    'nft.phases.phase4': 'Phase 4',
    'nft.phases.phase5': 'Phase 5',
    'nft.phases.bonus': 'Bonus Phase',
    'nft.phases.supply': '10,000 NFTs',
    'nft.phases.bonusPerNFT': '10% Bonus per NFT',
    'nft.phases.totalBonus': 'Total Bonus',
    'nft.phases.collect5': 'Collect 5 NFTs = 50% Bonus',
    'nft.phases.collect6': 'Collect 6 NFTs = 100% Bonus',
    'nft.phases.supreme': 'Supreme NFT',
    'nft.phases.supremeDesc': 'Free for those who have the 5 previous NFTs',
    'nft.phases.totalSupply': 'Total: 50,000 NFTs + Supreme NFTs',
    'nft.phases.airdropBonus': 'Airdrop Bonus',
    'nft.phases.airdropBonusDesc': 'Each NFT increases your airdrop bonus by 10%',
    
    // Airdrop Section
    'airdrop.title': 'Nutria Airdrop',
    'airdrop.subtitle': 'Free tokens for the community',
    'airdrop.description': 'Participate in our airdrop and receive Nutria tokens for free. Sign up now and be part of our community.',
    
    // Airdrop Status
    'airdrop.phase1Active': 'Phase 1 Active',
    'airdrop.participate': 'Participate in Airdrop',
    
    // Airdrop Steps
    'airdrop.howToParticipate': 'How to Participate',
    'airdrop.step': 'Step',
    'airdrop.createWallet': 'Create Wallet',
    'airdrop.createWalletDesc': 'Set up your EVM wallet to receive tokens.',
    'airdrop.followSocial': 'Follow Social Media',
    'airdrop.followSocialDesc': 'Follow our social media to stay updated.',
    'airdrop.completeQuests': 'Complete Quests',
    'airdrop.completeQuestsDesc': 'Complete simple tasks and earn extra points.',
    'airdrop.inviteFriends': 'Invite Friends',
    'airdrop.inviteFriendsDesc': 'Invite friends and earn bonuses for each referral.',
    
    // Airdrop Phases
    'airdrop.phases': 'Airdrop Phases',
    'airdrop.phase1': 'Phase 1',
    'airdrop.phase2': 'Phase 2',
    'airdrop.phase3': 'Phase 3',
    'airdrop.phase4': 'Phase 4',
    'airdrop.phase5': 'Phase 5',
    'airdrop.bonus': 'Bonus',
    'airdrop.active': 'Active',
    'airdrop.comingSoon': 'Coming Soon',
    'airdrop.planned': 'Planned',
    'airdrop.special': 'Special',
    
    // Airdrop Rewards
    'airdrop.rewardsEstimate': 'Rewards Estimate',
    'airdrop.minNTR': 'Min NTR',
    'airdrop.maxNTR': 'Max NTR',
    'airdrop.basicParticipation': 'Basic Participation',
    'airdrop.referralBonus': 'Referral Bonus',
    'airdrop.questsBonus': 'Quests Bonus',
    'airdrop.earlyAdopterBonus': 'Early Adopter Bonus',
    
    // Airdrop Stats
    'airdrop.participants': 'Participants',
    'airdrop.distributed': 'NTR Distributed',
    'airdrop.countries': 'Countries',
    'airdrop.valueDistributed': 'Value Distributed',
    'game.title': 'Nutria Game',
    'game.subtitle': 'Play and earn tokens',
    'game.description': 'A fun game where you can earn Nutria tokens by completing missions and challenges.',
    
    // Game Status
    'game.comingSoon': 'Coming Soon',
    'game.airdropMessage': 'Want a bigger and better airdrop? Participate in our game!',
    
    // Game Actions
    'game.playNow': 'Play Now',
    'game.openTelegram': 'Open Telegram',
    
    // Game Features
    'game.freeGame': 'Free Game',
    'game.freeGameDesc': 'Play for free and earn real tokens.',
    'game.earnTokens': 'Earn Tokens',
    'game.earnTokensDesc': 'Every action in the game generates NTR tokens.',
    'game.upgradesSkins': 'Upgrades & Skins',
    'game.upgradesSkinsDesc': 'Customize your nutria with unique upgrades.',
    'game.dailyChallenges': 'Daily Challenges',
    'game.dailyChallengesDesc': 'Complete daily missions for extra bonuses.',
    
    // Game Stats
    'game.gameStats': 'Game Statistics',
    'game.activePlayers': 'Active Players',
    'game.tokensDistributed': 'Tokens Distributed',
    'game.globalRanking': 'Global Ranking',
    'game.monthlyGrowth': 'Monthly Growth',
    
    // Game System
    'game.upgradeSystem': 'Upgrade System',
    'game.basicNutria': 'Basic Nutria',
    'game.goldenNutria': 'Golden Nutria',
    'game.diamondNutria': 'Diamond Nutria',
    'game.legendaryNutria': 'Legendary Nutria',
    'game.free': 'Free',
    'game.multiplier': 'Multiplier',
    'game.level': 'Level',
    
    // Game Challenges
    'game.dailyChallenge': 'Daily Challenge',
    'game.earn1000taps': 'Make 1000 taps to earn',
    
    // Game Gameplay
    'game.gameplayStyle': 'Gameplay Style',
    'game.gameplayDesc': 'Casual tapping game with simple mechanics and generous rewards.',
    'roadmap.title': 'Roadmap',
    'roadmap.description': 'Our journey to build a sustainable and transparent ecosystem.',
    
    // Roadmap Phases
    'roadmap.phase1': 'Launch and Foundation',
    'roadmap.phase2': 'Community Growth',
    'roadmap.phase3': 'Expansion and Partnerships',
    'roadmap.phase4': 'Gaming and Integration',
    'roadmap.phase5': 'Social Impact and Sustainability',
    
    // Roadmap Status
    'roadmap.completed': 'completed',
    'roadmap.current': 'current',
    'roadmap.upcoming': 'upcoming',
    'roadmap.planned': 'planned',
    'roadmap.future': 'future',
    
    // Roadmap Dates
    'roadmap.q1': 'Q1 2024',
    'roadmap.q2': 'Q2 2024',
    'roadmap.q3': 'Q3 2024',
    'roadmap.q4': 'Q4 2024',
    'roadmap.year2025': '2025',
    
    // Roadmap Descriptions
    'roadmap.phase1Desc': 'Project foundation with token launch and establishment of basic infrastructure.',
    'roadmap.phase2Desc': 'Focus on community growth and initial token distribution via airdrop.',
    'roadmap.phase3Desc': 'Expansion to new markets and establishment of strategic partnerships.',
    'roadmap.phase4Desc': 'Official game launch and integration with external platforms.',
    'roadmap.phase5Desc': 'Social impact program implementation and ecosystem consolidation.',
    
    // Roadmap Progress
    'roadmap.phase1Complete': 'Phase 1 Complete',
    'roadmap.phase2Current': 'Phase 2 Current',
    'roadmap.roadmapActive': 'Roadmap Active',
    'roadmap.phasesPlanned': 'Phases Planned',
    
    // Community Section
    'community.title': 'Community',
    'community.joinVibrant': 'Join our vibrant community and be part of the revolution that is changing the world through blockchain.',
    'community.socialNetworks': 'Social Networks',
    'community.dailyUpdates': 'Daily updates and official announcements',
    'community.communityChat': 'Community chat and support',
    'community.gamerCommunity': 'Gamer community and technical discussions',
    'community.allImportantLinks': 'All important links in one place',
    'community.globalCommunity': 'Global Community',
    'community.activeMembers': 'Active Members',
    'community.support24': '24/7 Support',
    'community.satisfactionRate': 'Satisfaction Rate',
    'community.exclusiveContent': 'Exclusive Content',
    'community.updatesAnalysis': 'Updates and Analysis',
    'community.newsletter': 'Newsletter',
    'community.receiveBestUpdates': 'Receive the best updates, market analysis and airdrop opportunities directly in your email.',
    'community.yourBestEmail': 'Your best email',
    'community.subscribe': 'Subscribe',
    'community.subscriptionConfirmed': 'Subscription Confirmed!',
    'community.thankYouJoining': 'Thank you for joining our community!',
    'community.weeklyUpdates': 'Weekly project updates',
    'community.earlyAccess': 'Early access to new features',
    'community.exclusiveAirdrops': 'Exclusive airdrop opportunities',
    'community.marketAnalysis': 'Market analysis and insights',
    'community.officialWhitepaper': 'Official Whitepaper',
    'community.readTechnicalDocs': 'Read our complete technical documentation',
    
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.confirm': 'Confirm',
    'common.close': 'Close',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.all': 'All',
    'common.none': 'None',
    'common.yes': 'Yes',
    'common.no': 'No',
    'common.ok': 'OK',
    'common.points': 'points',
    'common.missions': 'Missions',
    'common.ranking': 'Ranking',
    'common.referrals': 'Referrals',
    'common.daily': 'Daily',
    'common.completed': 'Completed',
    'common.inProgress': 'In Progress',
    'common.pending': 'Pending',
    'common.you': 'you',
    'common.noMissions': 'No missions available',
    'common.checkBackLater': 'Check back later for new missions',
    'common.noRanking': 'No ranking available',
    'common.beFirstToEarn': 'Be the first to earn points!',
    'common.wallet': 'Wallet',
    'common.profile': 'Profile',
    'common.dashboard': 'Dashboard',
    'common.user': 'User',
    'dashboard.welcome': 'Welcome',
    'dashboard.subtitle': 'Manage your points, missions and referrals',
    'dashboard.stats.ranking': 'Ranking',
    'dashboard.stats.totalPoints': 'Total Points',
    'dashboard.stats.references': 'References',
    'dashboard.stats.completedMissions': 'Completed Missions',
    'dashboard.stats.yourRanking': 'Your Ranking',
    'dashboard.tabs.points': 'Points',
    'dashboard.tabs.missions': 'Missions',
    'dashboard.tabs.referrals': 'Referrals',
    'dashboard.tabs.ranking': 'Ranking',
    'dashboard.tabs.profile': 'Profile',
    'user.profile.title': 'User Profile',
    'user.profile.edit': 'Edit Profile',
    'user.profile.save': 'Save Changes',
    'user.profile.username': 'Username',
    'user.profile.usernamePlaceholder': 'Enter your username',
    'user.profile.email': 'Email',
    'user.profile.emailPlaceholder': 'Enter your email',
    'user.profile.notSet': 'Not set',
    'user.profile.referralProgram': 'Referral Program',
    'user.profile.referralProgramDesc': 'Invite friends and earn points!',
    'user.profile.inviteCode': 'Invite Code',
    'user.profile.inviteLink': 'Invite Link',
    'user.referrals.statsTotal': 'Total Referrals',
    'user.referrals.statsPoints': 'Referral Points',
    'user.referrals.statsActive': 'Active Referrals',
    'user.referrals.yourInviteCode': 'Your Invite Code',
    'user.referrals.codeLabel': 'Referral Code',
    'user.referrals.linkLabel': 'Invite Link',
    'user.referrals.shareTwitter': 'Share on Twitter',
    'user.referrals.shareTelegram': 'Share on Telegram',
    'user.referrals.shareWhatsApp': 'Share on WhatsApp',
    'user.referrals.codeCopied': 'Code copied!',
    'user.referrals.linkCopied': 'Link copied!',
    'user.referrals.shareText': 'Join Nutria Token using my code:',
    'user.referrals.howItWorks': 'How it works:',
    'user.referrals.bullet1': 'Share your code with friends',
    'user.referrals.bullet2': 'They sign up using your code',
    'user.referrals.bullet3': 'You earn 100 points per referral',
    'user.referrals.bullet4': 'They get 50 bonus points',
    'user.referrals.referredUsersTitle': 'Referred Users',
    'user.referrals.referredAt': 'Referred at',
    'user.referrals.noneTitle': 'No referrals yet',
    'user.referrals.noneSubtitle': 'Share your code to start earning points!',
    'dashboard.pointsSection.totalPoints': 'Total Points',
    'dashboard.pointsSection.thisWeek': 'This Week',
    'dashboard.pointsSection.today': 'Today',
    'dashboard.pointsSection.pointsOrigin': 'Points Origin',
    'dashboard.pointsSection.missions': 'Missions',
    'dashboard.pointsSection.referrals': 'Referrals',
    'dashboard.pointsSection.temporalProgress': 'Temporal Progress',
    'dashboard.pointsSection.thisMonth': 'This Month',
    'dashboard.pointsSection.recentTransactions': 'Recent Transactions',

    

    
    'footer.description': 'Web3 gamification platform with NFTs, missions and rewards.',
    'footer.product': 'Product',
    'footer.community': 'Community',
    'footer.legal': 'Legal',
    'footer.terms': 'Terms of Use',
    'footer.privacy': 'Privacy Policy',
    'footer.cookies': 'Cookie Policy',
    'footer.support': 'Support',
    'footer.rights': 'All rights reserved.',
    'footer.quickLinks': 'Quick Links',
    'footer.settings': 'Settings',
    'footer.language': 'Language',
    'footer.theme': 'Theme',
    'footer.dark': 'Dark',
    'footer.light': 'Light',
    
    // Terms & Privacy Pages
    'terms.title': 'Terms of Use',
    'terms.lastUpdate': 'Last updated: September 1st, 2025',
    'terms.backToHome': 'Back to Home',
    'terms.acceptance.title': '1. Acceptance of Terms',
    'terms.acceptance.description': 'By accessing and using this platform, you agree to comply with and be bound by these Terms of Use. If you do not agree to any part of these terms, you should not use our services.',
    'terms.service.title': '2. Service Description',
    'terms.service.description': 'Our platform offers:',
    'terms.service.points': 'Points and rewards system for completing missions',
    'terms.service.referral': 'Referral program to invite new users',
    'terms.service.ranking': 'Competitive ranking among users',
    'terms.service.wallet': 'Digital wallet connection for rewards',
    'terms.service.nfts': 'Access to NFTs and exclusive content',
    'terms.account.title': '3. Registration and User Account',
    'terms.account.description': 'To use our services, you must:',
    'terms.account.info': 'Provide accurate and up-to-date information',
    'terms.account.security': 'Maintain the security of your account and password',
    'terms.account.notify': 'Notify us immediately of any unauthorized use',
    'terms.account.responsibility': 'Be responsible for all activities on your account',
    'terms.points.title': '4. Points and Rewards System',
    'terms.points.description': 'Our system works as follows:',
    'terms.points.earn': 'Points are earned by completing specific missions and tasks',
    'terms.points.referral': 'Successful referrals generate bonus points',
    'terms.points.exchange': 'Points can be exchanged for rewards as available',
    'terms.points.adjust': 'We reserve the right to adjust the points system',
    'terms.points.fraud': 'Fraudulent activities will result in point loss and suspension',
    'terms.referral.title': '5. Referral Program',
    'terms.referral.description': 'When participating in the referral program:',
    'terms.referral.unique': 'You receive a unique code to share',
    'terms.referral.earn': 'Earn points when users sign up with your code',
    'terms.referral.real': 'Referrals must be from real and unique users',
    'terms.referral.prohibited': 'We prohibit spam, fake account creation, or deceptive methods',
    
    // Terms - Additional Sections (English)
    'terms.wallet.title': '6. Digital Wallet',
    'terms.wallet.description': 'To receive rewards, you can connect a digital wallet:',
    'terms.wallet.connection': 'Secure connection with EVM-compatible wallets',
    'terms.wallet.verification': 'Ownership verification through signature',
    'terms.wallet.security': 'Your private key is never accessed by us',
    'terms.wallet.responsibility': 'You are responsible for your wallet security',
    
    'terms.nfts.title': '7. NFTs and Digital Content',
    'terms.nfts.description': 'Our platform offers exclusive NFTs:',
    'terms.nfts.ownership': 'NFTs are unique tokens on the blockchain',
    'terms.nfts.utilities': 'Each NFT offers specific utilities on the platform',
    'terms.nfts.transfer': 'NFTs can be transferred between users',
    'terms.nfts.licensing': 'Non-commercial use license for NFTs',
    
    'terms.prohibited.title': '8. Prohibited Activities',
    'terms.prohibited.description': 'It is strictly prohibited:',
    'terms.prohibited.spam': 'Sending spam or unsolicited messages',
    'terms.prohibited.fraud': 'Creating fake or multiple accounts',
    'terms.prohibited.manipulation': 'Manipulating the points or ranking system',
    'terms.prohibited.illegal': 'Using for illegal or harmful activities',
    
    'terms.suspension.title': '9. Suspension and Banning',
    'terms.suspension.description': 'Violations may result in:',
    'terms.suspension.warning': 'Warning and violation correction',
    'terms.suspension.temporary': 'Temporary account suspension',
    'terms.suspension.permanent': 'Permanent platform ban',
    'terms.suspension.appeal': 'Right to appeal within 30 days',
    
    'terms.modifications.title': '10. Terms Modifications',
    'terms.modifications.description': 'We reserve the right to:',
    'terms.modifications.update': 'Update these terms at any time',
    'terms.modifications.notify': 'Notify about significant changes',
    'terms.modifications.continuation': 'Continued use means acceptance of changes',
    'terms.modifications.rejection': 'Rejecting changes results in account termination',
    
    'terms.contact.title': '11. Contact and Support',
    'terms.contact.description': 'For questions about these terms:',
    'terms.contact.email': 'Email: legal@nutria.com',
    'terms.contact.telegram': 'Telegram: @NutriaSupport',
    'terms.contact.discord': 'Discord: Nutria Community',
    'terms.contact.response': 'Response within 48 business hours',
    
    // Privacy Page
    'privacy.title': 'Privacy Policy',
    'privacy.lastUpdate': 'Last updated: September 1st, 2025',
    'privacy.collection.title': '1. Information We Collect',
    'privacy.collection.provided': 'Information You Provide:',
    'privacy.collection.username': 'Username and email when registering',
    'privacy.collection.wallet': 'Digital wallet address (optional)',
    'privacy.collection.profile': 'Profile information you choose to share',
    'privacy.collection.referral': 'Referral code used during registration',
    'privacy.collection.automatic': 'Automatically Collected Information:',
    'privacy.collection.ip': 'IP address and approximate location',
    'privacy.collection.device': 'Device and browser information',
    'privacy.collection.pages': 'Pages visited and usage time',
    'privacy.collection.interactions': 'Interactions with missions and content',
    'privacy.usage.title': '2. How We Use Your Information',
    'privacy.usage.description': 'We use your information to:',
    'privacy.usage.services': 'Provide and improve our services',
    'privacy.usage.missions': 'Process missions and calculate points',
    'privacy.usage.referrals': 'Manage referral program',
    'privacy.usage.notifications': 'Send important notifications about your account',
    'privacy.usage.fraud': 'Prevent fraud and abuse',
    'privacy.usage.analytics': 'Analyze platform usage for improvements',
    'privacy.usage.legal': 'Comply with legal obligations',
    'privacy.sharing.title': '3. Information Sharing',
    'privacy.sharing.description': 'We do not sell your personal information. We may share data only in the following situations:',
    'privacy.sharing.consent': 'With your consent: When you expressly authorize',
    'privacy.sharing.providers': 'Service providers: Companies that help us operate the platform',
    'privacy.sharing.legal': 'Legal obligations: When required by law or legal process',
    'privacy.sharing.protection': 'Platform protection: To prevent fraud or terms violations',
    'privacy.sharing.ranking': 'Public ranking: Ranking positions may be visible (without personal data)',
    
    // Privacy - Additional Sections (English)
    'privacy.security.title': '4. Information Security',
    'privacy.security.description': 'We implement robust security measures:',
    'privacy.security.encryption': 'End-to-end encryption for sensitive data',
    'privacy.security.access': 'Restricted access only to authorized employees',
    'privacy.security.monitoring': 'Continuous security monitoring',
    'privacy.security.breach': 'Immediate notification in case of breach',
    
    'privacy.retention.title': '5. Data Retention',
    'privacy.retention.description': 'We keep your information for the necessary time:',
    'privacy.retention.active': 'Active accounts: During the entire usage period',
    'privacy.retention.inactive': 'Inactive accounts: Up to 2 years after last access',
    'privacy.retention.legal': 'Legal obligations: As required by law',
    'privacy.retention.deletion': 'Deletion: Deletion request within 30 days',
    
    'privacy.cookies.title': '6. Cookies and Similar Technologies',
    'privacy.cookies.description': 'We use cookies to improve your experience:',
    'privacy.cookies.essential': 'Essential cookies for basic functionality',
    'privacy.cookies.analytics': 'Analytics cookies for site improvements',
    'privacy.cookies.preferences': 'Preference cookies for customization',
    'privacy.cookies.control': 'Full control over cookies through the panel',
    
    'privacy.thirdParty.title': '7. Third-Party Services',
    'privacy.thirdParty.description': 'Some services are provided by third parties:',
    'privacy.thirdParty.analytics': 'Google Analytics for site metrics',
    'privacy.thirdParty.payment': 'Payment processors for transactions',
    'privacy.thirdParty.hosting': 'Hosting and infrastructure services',
    'privacy.thirdParty.privacy': 'Each third party has its own privacy policy',
    
    'privacy.children.title': '8. Children Protection',
    'privacy.children.description': 'Our platform is not intended for children under 13:',
    'privacy.children.age': 'Age verification during registration',
    'privacy.children.parental': 'Parental consent for users under 18',
    'privacy.children.removal': 'Immediate removal of minor accounts',
    'privacy.children.reporting': 'Reporting system for violations',
    
    'privacy.international.title': '9. International Transfers',
    'privacy.international.description': 'Your data may be processed in different countries:',
    'privacy.international.standards': 'Adequacy with data protection laws',
    'privacy.international.safeguards': 'Contractual safeguards for protection',
    'privacy.international.rights': 'Your rights remain the same',
    'privacy.international.compliance': 'Compliance with GDPR and other laws',
    
    'privacy.rights.title': '10. Your Rights',
    'privacy.rights.description': 'You have the following rights:',
    'privacy.rights.access': 'Access all information we have about you',
    'privacy.rights.correction': 'Correct incorrect or outdated information',
    'privacy.rights.deletion': 'Request deletion of your personal data',
    'privacy.rights.portability': 'Receive your data in portable format',
    'privacy.rights.objection': 'Object to the processing of your data',
    
    'privacy.contact.title': '11. Contact and Rights Exercise',
    'privacy.contact.description': 'To exercise your rights or questions:',
    'privacy.contact.dpo': 'Data Protection Officer: dpo@nutria.com',
    'privacy.contact.general': 'General email: privacy@nutria.com',
    'privacy.contact.response': 'Response within 30 business days',
    'privacy.contact.complaint': 'Right to file a complaint with the competent authority',
    
    // Footer Messages (English)
    'terms.footer.message': 'By continuing to use our platform, you confirm that you have read, understood and agree to these Terms of Use.',
    'privacy.footer.message': 'This policy describes how we protect and use your information. Your use of the platform indicates agreement with these practices.',
    
    // Cookie Consent Modal
    'cookies.title': 'Cookie Policy',
    'cookies.description': 'We use cookies and similar technologies to improve your experience, analyze traffic and personalize content.',
    'cookies.essential.title': 'Essential Cookies',
    'cookies.essential.description': 'Necessary for basic site functionality',
    'cookies.essential.required': 'Required',
    'cookies.analytics.title': 'Analytics Cookies',
    'cookies.analytics.description': 'Help us understand how you use the site',
    'cookies.marketing.title': 'Marketing Cookies',
    'cookies.marketing.description': 'Used to personalize ads and content',
    'cookies.acceptAll': 'Accept All',
    'cookies.acceptSelected': 'Accept Selected',
    'cookies.rejectAll': 'Reject All',
    
    // Login Modal
    'auth.login': 'Login',
    'auth.signup': 'Sign Up',
    'auth.email': 'Email',
    'auth.emailPlaceholder': 'Your email',
    'auth.password': 'Password',
    'auth.passwordPlaceholder': 'Your password',
    'auth.username': 'Username',
    'auth.usernamePlaceholder': 'Your username',
    'auth.referralCode': 'Invite Code (optional)',
    'auth.referralCodePlaceholder': 'Invite code',
    'auth.loginButton': 'Login',
    'auth.signupButton': 'Create Account',
    'auth.forgotPassword': 'Forgot password?',
    'auth.alreadyHaveAccount': 'Already have an account?',
    'auth.dontHaveAccount': 'Don\'t have an account?',
    'auth.fillAllFields': 'Fill in all fields',
    'auth.fillRequiredFields': 'Fill in all required fields',
    'auth.passwordMinLength': 'Password must be at least 6 characters',
    'auth.loginError': 'Login error',
    'auth.signupError': 'Account creation error',
    'auth.unexpectedError': 'Unexpected error',
    'auth.loginSuccess': 'Login successful!',
    'auth.signupSuccess': 'Account created successfully! Check your email.',
    'auth.referralApplied': 'Invite code applied:',
    
    // Presale Section
    'presale.title': 'Nutria Token Presale',
    'presale.subtitle': 'Join the presale and secure your tokens with special conditions',
    'presale.description': 'Join the presale and secure your tokens with special conditions before the official launch.',
    
    // Presale Stats
    'presale.stats.totalRaised': 'Total Raised',
    'presale.stats.participants': 'Participants',
    'presale.stats.daysLeft': 'Days Left',
    'presale.stats.progress': 'Progress',
    'presale.stats.progressCompleted': 'completed',
    
    // Presale Progress
    'presale.progress.title': 'Presale Progress',
    'presale.progress.raised': 'Raised',
    'presale.progress.timeRemaining': 'Time Remaining',
    
    // Token Selection
    'presale.tokens.title': 'Payment Token',
    'presale.tokens.minBuy': 'Min Buy',
    'presale.tokens.maxBuy': 'Max Buy',
    
    // Presale Info
    'presale.info.title': 'Presale Information',
    'presale.info.softCap': 'Soft Cap',
    'presale.info.hardCap': 'Hard Cap',
    'presale.info.tokenPrice': 'Token Price',
    'presale.info.conversionRate': 'Conversion Rate',
    
    // Purchase Form
    'presale.form.title': 'Purchase Form',
    'presale.form.amount': 'Amount',
    'presale.form.total': 'Total',
    'presale.form.submit': 'Submit',
    
    // Purchase Form Details
    'presale.purchase.title': 'Buy NTR Tokens',
    'presale.purchase.amount': 'Amount',
    'presale.purchase.minMax': 'Min: {min} | Max: {max}',
    'presale.purchase.valueIn': 'Value in {token}',
    'presale.purchase.tokensReceived': 'NTR Tokens Received',
    'presale.purchase.totalTokens': 'Total Tokens',
    'presale.purchase.buyNow': 'Buy Now',
    'presale.purchase.processing': 'Processing...',
    'presale.purchase.terms': 'By purchasing, you agree to our',
    'presale.purchase.termsLink': 'terms and conditions',
    
    // Benefits
    'presale.benefits.title': 'Why Participate?',
    'presale.benefits.discount': 'Exclusive discount price',
    'presale.benefits.secure': 'Secure and audited tokens',
    'presale.benefits.earlyAccess': 'Early access to the project',
    'presale.benefits.limitedTime': 'Limited time to participate',
    
    // Token Types
    'presale.tokens.usdc.name': 'USD Coin',
    'presale.tokens.usdc.description': 'Most reliable and globally accepted stablecoin',
    'presale.tokens.usdc.benefit1': 'Stable price',
    'presale.tokens.usdc.benefit2': 'Accepted globally',
    'presale.tokens.usdc.benefit3': 'Low volatility',
    'presale.tokens.usdc.benefit4': 'Fast transactions',
    
    'presale.tokens.usdt.name': 'Tether',
    'presale.tokens.usdt.description': 'Leading volume and liquidity stablecoin',
    'presale.tokens.usdt.benefit1': 'Higher liquidity',
    'presale.tokens.usdt.benefit2': 'Accepted on all exchanges',
    'presale.tokens.usdt.benefit3': 'Stable price',
    'presale.tokens.usdt.benefit4': 'Reliable transactions',
    
    'presale.tokens.eth.name': 'Ethereum',
    'presale.tokens.eth.description': 'Native cryptocurrency of the Ethereum network',
    'presale.tokens.eth.benefit1': 'Potential for appreciation',
    'presale.tokens.eth.benefit2': 'Safer network',
    'presale.tokens.eth.benefit3': 'Higher acceptance',
    'presale.tokens.eth.benefit4': 'Robust ecosystem',
    
    'presale.tokens.matic.name': 'Polygon',
    'presale.tokens.matic.description': 'Native token of the Polygon network',
    'presale.tokens.matic.benefit1': 'Very low fees',
    'presale.tokens.matic.benefit2': 'Ultra-fast transactions',
    'presale.tokens.matic.benefit3': 'Compatible with Ethereum',
    'presale.tokens.matic.benefit4': 'Superior scalability',
    
    // Error Messages
    'presale.error.notFound': 'Presale not found',
    'presale.error.notAvailable': 'Presale page not available at the moment. Redirecting...'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt');

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language;
    if (saved && ['pt', 'en'].includes(saved)) {
      setLanguage(saved);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage: handleSetLanguage,
      t
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
