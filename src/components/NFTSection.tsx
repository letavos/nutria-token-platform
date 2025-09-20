
import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Sparkles, Crown, Gem, Star, Eye, Zap, Flame, Shield, Plus, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface NFT {
  id?: string;
  name: string;
  name_en: string;
  description: string;
  description_en: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'supreme';
  supply: number;
  price: number;
  image_url: string;
  utilities: string[];
  utilities_en: string[];
  active: boolean;
}

const NFTSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [nfts, setNFTs] = useState<NFT[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Dados padrão para fallback
  const mockNFTs: NFT[] = [
    {
      id: '1',
      name: 'Nutria Legendary',
      name_en: 'Nutria Legendary',
      description: 'NFT lendário da coleção Nutria com poderes especiais',
      description_en: 'Legendary NFT from the Nutria collection with special powers',
      rarity: 'legendary',
      supply: 100,
      price: 100,
      image_url: '',
      utilities: ['Staking', 'VIP Access'],
      utilities_en: ['Staking', 'VIP Access'],
      active: true
    },
    {
      id: '2',
      name: 'Nutria Epic',
      name_en: 'Nutria Epic',
      description: 'NFT épico com utilidades especiais no jogo',
      description_en: 'Epic NFT with special game utilities',
      rarity: 'epic',
      supply: 250,
      price: 50,
      image_url: '',
      utilities: ['Game Powers', 'Staking'],
      utilities_en: ['Game Powers', 'Staking'],
      active: true
    },
    {
      id: '3',
      name: 'Nutria Rare',
      name_en: 'Nutria Rare',
      description: 'NFT raro com acesso a funcionalidades exclusivas',
      description_en: 'Rare NFT with access to exclusive features',
      rarity: 'rare',
      supply: 500,
      price: 25,
      image_url: '',
      utilities: ['VIP Access', 'Early Access'],
      utilities_en: ['VIP Access', 'Early Access'],
      active: true
    },
    {
      id: '4',
      name: 'Nutria Common',
      name_en: 'Nutria Common',
      description: 'NFT básico com acesso a staking e governança',
      description_en: 'Basic NFT with access to staking and governance',
      rarity: 'common',
      supply: 1000,
      price: 10,
      image_url: '',
      utilities: ['Staking', 'Governance'],
      utilities_en: ['Staking', 'Governance'],
      active: true
    },
    {
      id: '5',
      name: 'Nutria Mythic',
      name_en: 'Nutria Mythic',
      description: 'NFT mítico com poderes únicos no ecossistema',
      description_en: 'Mythic NFT with unique ecosystem powers',
      rarity: 'mythic',
      supply: 50,
      price: 200,
      image_url: '',
      utilities: ['Exclusive Content', 'Trading Fee Reduction'],
      utilities_en: ['Exclusive Content', 'Trading Fee Reduction'],
      active: true
    },
    {
      id: '6',
      name: 'Nutria Supreme',
      name_en: 'Nutria Supreme',
      description: 'NFT supremo - o mais raro e poderoso',
      description_en: 'Supreme NFT - the rarest and most powerful',
      rarity: 'supreme',
      supply: 25,
      price: 500,
      image_url: '',
      utilities: ['All Utilities', 'Master Access'],
      utilities_en: ['All Utilities', 'Master Access'],
      active: true
    }
  ];

  // Carregar NFTs do admin (mock data por enquanto)
  useEffect(() => {
    loadNFTs();
    
    // Listener para detectar mudanças no localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'nftCollection') {
        console.log('Detectada mudança na coleção de NFTs, recarregando...');
        loadNFTs();
      }
    };
    
    // Listener para mudanças na mesma aba
    const handleLocalStorageChange = () => {
      console.log('Detectada mudança local na coleção de NFTs, recarregando...');
      loadNFTs();
    };
    
    // Adicionar listeners
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('localStorageChange', handleLocalStorageChange);
    
    // Cleanup
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('localStorageChange', handleLocalStorageChange);
    };
  }, []);

  const loadNFTs = async () => {
    try {
      setLoading(true);
      
      // Tentar carregar do localStorage (configurado pelo admin)
      const savedNFTs = localStorage.getItem('nftCollection');
      if (savedNFTs) {
        const parsedNFTs = JSON.parse(savedNFTs);
        
        // Filtrar apenas NFTs ativos
        const activeNFTs = parsedNFTs.filter((nft: NFT) => nft.active === true);
        
        if (activeNFTs.length > 0) {
          setNFTs(activeNFTs);
          console.log('NFTs ativos carregados do admin:', activeNFTs);
        } else {
          console.log('Nenhum NFT ativo encontrado, usando padrão');
          setNFTs(mockNFTs);
        }
      } else {
        // Fallback para dados padrão se não houver configuração do admin
        console.log('Usando NFTs padrão - configure no admin');
        setNFTs(mockNFTs);
      }
      
    } catch (error) {
      console.error('Erro ao carregar NFTs:', error);
      // Fallback para dados padrão em caso de erro
      setNFTs(mockNFTs);
    } finally {
      setLoading(false);
    }
  };

  const getRarityColor = (rarity: string) => {
    const colors = {
      common: 'from-gray-500 to-gray-600',
      rare: 'from-blue-500 to-blue-600',
      epic: 'from-purple-500 to-purple-600',
      legendary: 'from-yellow-500 to-orange-500',
      mythic: 'from-red-500 to-pink-500',
      supreme: 'from-indigo-500 to-purple-600'
    };
    return colors[rarity as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const getRarityLabel = (rarity: string) => {
    const labels = {
      common: t('nft.normal'),
      rare: t('nft.rare'),
      epic: t('nft.epic'),
      legendary: t('nft.legendary'),
      mythic: t('nft.mythic'),
      supreme: t('nft.supreme')
    };
    return labels[rarity as keyof typeof labels] || rarity;
  };

  const openImageModal = (imageUrl: string) => {
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const utilities = [
    { icon: Zap, text: t('nft.utility.staking'), color: 'text-nutria-green' },
    { icon: Crown, text: t('nft.utility.vip'), color: 'text-nutria-gold' },
    { icon: Gem, text: t('nft.utility.game'), color: 'text-nutria-purple' },
    { icon: Eye, text: t('nft.utility.exclusive'), color: 'text-nutria-orange' },
  ];

  if (loading) {
    return (
      <section id="nft" className="py-20 bg-background dark:bg-background bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin h-12 w-12 border-4 border-nutria-purple border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Carregando NFTs...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="nft" className="py-20 bg-background dark:bg-background bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {t('nft.title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            {t('nft.description')}
          </p>
          
          {/* Sistema de Fases NFT */}
          <div className="bg-gradient-to-r from-nutria-purple/10 to-nutria-green/10 rounded-2xl p-8 border border-nutria-purple/20 mb-12">
            <h3 className="text-2xl font-bold text-nutria-purple mb-4">
              {t('nft.phases.title')}
            </h3>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">
              {t('nft.phases.subtitle')}
            </p>
            <p className="text-base text-gray-600 dark:text-gray-400 mb-8 max-w-4xl mx-auto">
              {t('nft.phases.description')}
            </p>
            
            {/* Fases */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {/* Fases 1-5 */}
              {[1, 2, 3, 4, 5].map((phase) => (
                <div key={phase} className="bg-white dark:bg-slate-800 rounded-xl p-4 border-2 border-nutria-purple/30 text-center">
                  <div className="text-2xl font-bold text-nutria-purple mb-2">
                    {t(`nft.phases.phase${phase}`)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {t('nft.phases.supply')}
                  </div>
                  <div className="text-lg font-semibold text-nutria-green">
                    {t('nft.phases.bonusPerNFT')}
                  </div>
                </div>
              ))}
              
              {/* Fase Bônus */}
              <div className="bg-gradient-to-r from-nutria-gold to-nutria-orange rounded-xl p-4 border-2 border-nutria-gold/50 text-center">
                <div className="text-2xl font-bold text-white mb-2">
                  {t('nft.phases.bonus')}
                </div>
                <div className="text-sm text-white/80 mb-2">
                  {t('nft.phases.supreme')}
                </div>
                <div className="text-lg font-semibold text-white">
                  {t('nft.phases.supremeDesc')}
                </div>
              </div>
            </div>
            
            {/* Sistema de Bonus */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-nutria-green/30">
                <h4 className="text-xl font-bold text-nutria-green mb-3">
                  {t('nft.phases.collect5')}
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  {t('nft.phases.airdropBonusDesc')}
                </p>
                <div className="mt-4 text-3xl font-bold text-nutria-green">
                  50%
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-nutria-purple to-nutria-green rounded-xl p-6 text-white">
                <h4 className="text-xl font-bold mb-3">
                  {t('nft.phases.collect6')}
                </h4>
                <p className="text-white/80">
                  {t('nft.phases.airdropBonusDesc')}
                </p>
                <div className="mt-4 text-3xl font-bold">
                  100%
                </div>
              </div>
            </div>
            
            {/* Total Supply */}
            <div className="mt-8 text-center">
              <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                {t('nft.phases.totalSupply')}
              </div>
            </div>
          </div>
        </div>

        {/* Utilities */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {utilities.map((utility, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-full border border-gray-200 dark:border-slate-700 shadow-sm"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <utility.icon className={`h-4 w-4 ${utility.color}`} />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {utility.text}
              </span>
            </div>
          ))}
        </div>

        {/* NFT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {nfts.map((nft, index) => (
            <Card
              key={nft.id}
              className={`relative overflow-hidden transition-all duration-300 cursor-pointer group ${
                hoveredCard === index ? 'scale-105 shadow-2xl' : 'hover:scale-102'
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                {/* NFT Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center overflow-hidden">
                  {nft.image_url ? (
                    <img 
                      src={nft.image_url} 
                      alt={language === 'pt' ? nft.name : nft.name_en}
                      className="w-full h-full object-contain cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => openImageModal(nft.image_url)}
                    />
                  ) : (
                    <div className="text-center p-4">
                      <div className="relative mb-3">
                        <div className="w-16 h-16 mx-auto bg-slate-600 dark:bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-500 dark:border-slate-600">
                          <span className="text-3xl font-bold text-slate-400 dark:text-slate-500">?</span>
                        </div>
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-slate-500 dark:bg-slate-600 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-slate-300 dark:text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      </div>
                      <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-1">
                        {language === 'pt' ? 'NFT EM BREVE' : 'NFT COMING SOON'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-500">
                        {language === 'pt' ? 'Bloqueado' : 'Locked'}
                      </p>
                    </div>
                  )}
                  
                  {/* Rarity Badge */}
                  <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getRarityColor(nft.rarity)}`}>
                    {getRarityLabel(nft.rarity)}
                  </div>
                </div>

                {/* NFT Info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {language === 'pt' ? nft.name : nft.name_en}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {language === 'pt' ? nft.description : nft.description_en}
                  </p>
                  
                                     {/* Supply & Price */}
                   <div className="flex justify-between items-center mb-3">
                     <span className="text-sm text-gray-500 dark:text-gray-400">
                       Supply: {nft.supply.toLocaleString()}
                     </span>
                     <span className="text-sm font-semibold text-nutria-green">
                       {nft.price} USDC
                     </span>
                   </div>

                  {/* Utilities */}
                  <div className="flex flex-wrap gap-1">
                    {nft.utilities.slice(0, 3).map((utility, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-nutria-purple/10 text-nutria-purple rounded-full"
                      >
                        {utility}
                      </span>
                    ))}
                    {nft.utilities.length > 3 && (
                      <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                        +{nft.utilities.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-nutria-purple">{nfts.length}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('nft.stats.total')}</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-nutria-gold">6</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('nft.stats.rarities')}</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-nutria-green">8</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('nft.stats.utilities')}</div>
          </div>
          <div className="text-center p-4 bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700">
            <div className="text-2xl font-bold text-nutria-orange">100%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{t('nft.stats.onchain')}</div>
          </div>
        </div>
      </div>
      
      {/* Modal para visualizar imagem */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeImageModal}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src={selectedImage} 
              alt="NFT Preview" 
              className="max-w-full max-h-full w-auto h-auto object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 w-10 h-10 bg-black bg-opacity-50 text-white rounded-full flex items-center justify-center hover:bg-opacity-75 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default NFTSection;
