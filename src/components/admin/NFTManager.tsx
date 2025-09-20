import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Image, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X,
  Crown,
  Star,
  Zap,
  Shield,
  Gem,
  Sparkles,
  Eye
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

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
  created_at?: string;
}

const rarityOptions = [
  { value: 'common', label: 'Common', color: 'bg-gray-500', icon: Shield },
  { value: 'rare', label: 'Rare', color: 'bg-blue-500', icon: Star },
  { value: 'epic', label: 'Epic', color: 'bg-purple-500', icon: Zap },
  { value: 'legendary', label: 'Legendary', color: 'bg-orange-500', icon: Crown },
  { value: 'mythic', label: 'Mythic', color: 'bg-red-500', icon: Gem },
  { value: 'supreme', label: 'Supreme', color: 'bg-yellow-500', icon: Sparkles }
];

const utilityOptionsPT = [
  'Estacionamento',
  'Acesso VIP',
  'Poderes de Jogo',
  'Conteúdo Exclusivo',
  'Governança',
  'Bônus de Airdrop',
  'Redução de Taxa de Negociação',
  'Acesso Antecipado'
];

const utilityOptionsEN = [
  'Parking',
  'VIP Access',
  'Game Powers',
  'Exclusive Content',
  'Governance',
  'Airdrop Bonus',
  'Trading Fee Reduction',
  'Early Access'
];

  // NFTs padrão pré-configurados
  const defaultNFTs: NFT[] = [
    {
      id: '1',
      name: 'Nutria Legendary',
      name_en: 'Nutria Legendary',
      description: 'NFT lendário da coleção Nutria com poderes especiais e acesso VIP',
      description_en: 'Legendary NFT from the Nutria collection with special powers and VIP access',
      rarity: 'legendary',
      supply: 100,
      price: 100,
      image_url: '',
      utilities: ['Staking', 'VIP Access', 'Game Powers'],
      utilities_en: ['Staking', 'VIP Access', 'Game Powers'],
      active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      name: 'Nutria Epic',
      name_en: 'Nutria Epic',
      description: 'NFT épico com utilidades especiais no jogo e bônus de staking',
      description_en: 'Epic NFT with special game utilities and staking bonuses',
      rarity: 'epic',
      supply: 250,
      price: 50,
      image_url: '',
      utilities: ['Game Powers', 'Staking', 'Early Access'],
      utilities_en: ['Game Powers', 'Staking', 'Early Access'],
      active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      name: 'Nutria Rare',
      name_en: 'Nutria Rare',
      description: 'NFT raro com acesso a funcionalidades exclusivas e governança',
      description_en: 'Rare NFT with access to exclusive features and governance',
      rarity: 'rare',
      supply: 500,
      price: 25,
      image_url: '',
      utilities: ['VIP Access', 'Early Access', 'Governance'],
      utilities_en: ['VIP Access', 'Early Access', 'Governance'],
      active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '4',
      name: 'Nutria Common',
      name_en: 'Nutria Common',
      description: 'NFT básico com acesso a staking e participação na comunidade',
      description_en: 'Basic NFT with access to staking and community participation',
      rarity: 'common',
      supply: 1000,
      price: 10,
      image_url: '',
      utilities: ['Staking', 'Governance'],
      utilities_en: ['Staking', 'Governance'],
      active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '5',
      name: 'Nutria Mythic',
      name_en: 'Nutria Mythic',
      description: 'NFT mítico com poderes únicos no ecossistema e conteúdo exclusivo',
      description_en: 'Mythic NFT with unique ecosystem powers and exclusive content',
      rarity: 'mythic',
      supply: 50,
      price: 200,
      image_url: '',
      utilities: ['Exclusive Content', 'Trading Fee Reduction', 'All Utilities'],
      utilities_en: ['Exclusive Content', 'Trading Fee Reduction', 'All Utilities'],
      active: true,
      created_at: new Date().toISOString()
    },
    {
      id: '6',
      name: 'Nutria Supreme',
      name_en: 'Nutria Supreme',
      description: 'NFT supremo - o mais raro e poderoso com acesso total ao ecossistema',
      description_en: 'Supreme NFT - the rarest and most powerful with total ecosystem access',
      rarity: 'supreme',
      supply: 25,
      price: 500,
      image_url: '',
      utilities: ['All Utilities', 'Master Access', 'Exclusive Content'],
      utilities_en: ['All Utilities', 'Master Access', 'Exclusive Content'],
      active: true,
      created_at: new Date().toISOString()
    }
  ];

export default function NFTManager() {
  const { language } = useLanguage();
  const [nfts, setNfts] = useState<NFT[]>(defaultNFTs);
  const [editingNFT, setEditingNFT] = useState<NFT | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [expandedNFTs, setExpandedNFTs] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadNFTs();
  }, []);

  const toggleNFTExpansion = (nftId: string) => {
    setExpandedNFTs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nftId)) {
        newSet.delete(nftId);
      } else {
        newSet.add(nftId);
      }
      return newSet;
    });
  };

  const isNFTExpanded = (nftId: string) => expandedNFTs.has(nftId);

  const updateNFT = (id: string, updates: Partial<NFT>) => {
    setNfts(prev => 
      prev.map(nft => 
        nft.id === id ? { ...nft, ...updates } : nft
      )
    );
  };



  const loadNFTs = async () => {
    try {
      setLoading(true);
      
      // Tentar carregar do localStorage primeiro
      const savedNFTs = localStorage.getItem('nftCollection');
      if (savedNFTs) {
        const parsedNFTs = JSON.parse(savedNFTs);
        console.log('Carregando NFTs salvos:', parsedNFTs);
        setNfts(parsedNFTs);
      } else {
        // Se não houver dados salvos, usar os padrão
        console.log('Carregando NFTs padrão');
        setNfts(defaultNFTs);
      }
      
    } catch (error) {
      console.error('Erro ao carregar NFTs:', error);
      toast.error('Erro ao carregar NFTs');
      // Fallback para dados padrão
      setNfts(defaultNFTs);
    } finally {
      setLoading(false);
    }
  };

  const saveNFTs = async () => {
    try {
      setLoading(true);
      
      // Salvar no localStorage por enquanto
      // Em produção, salvaria no banco de dados
      localStorage.setItem('nftCollection', JSON.stringify(nfts));
      
      // Disparar evento customizado para notificar mudanças
      window.dispatchEvent(new Event('localStorageChange'));
      
      toast.success('NFTs salvos com sucesso!');
      console.log('NFTs salvos:', nfts);
      
    } catch (error) {
      console.error('Erro ao salvar NFTs:', error);
      toast.error('Erro ao salvar NFTs');
    } finally {
      setLoading(false);
    }
  };

  // Salvar automaticamente quando uma imagem for carregada
  const handleImageUpload = async (nftId: string, file: File) => {
    try {
      // Converter imagem para base64 para persistir
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64String = e.target?.result as string;
        updateNFT(nftId, { image_url: base64String });
        
        // Salvar automaticamente após upload da imagem
        setTimeout(() => {
          saveNFTs();
        }, 100);
        
        toast.success('Imagem carregada e salva com sucesso!');
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Erro ao processar imagem:', error);
      toast.error('Erro ao processar imagem');
    }
  };

  const createNFT = () => {
    const newNFT: NFT = {
      name: 'Novo NFT',
      name_en: 'New NFT',
      description: 'Descrição do novo NFT',
      description_en: 'Description of the new NFT',
      rarity: 'common',
      supply: 100,
      price: 0.01,
      image_url: '',
      utilities: ['Staking'],
      utilities_en: ['Staking'],
      active: true
    };
    
    setNfts(prev => [...prev, { ...newNFT, id: Date.now().toString() }]);
    
    // Salvar automaticamente após criar novo NFT
    setTimeout(() => {
      saveNFTs();
    }, 100);
    
    setIsCreating(false);
  };

  const deleteNFT = (id: string) => {
    setNfts(prev => prev.filter(nft => nft.id !== id));
    
    // Salvar automaticamente após deletar NFT
    setTimeout(() => {
      saveNFTs();
    }, 100);
    
    toast.success('NFT removido com sucesso!');
  };

  const toggleNFTStatus = (id: string) => {
    updateNFT(id, { active: !nfts.find(nft => nft.id === id)?.active });
    
    // Salvar automaticamente após alterar status
    setTimeout(() => {
      saveNFTs();
    }, 100);
  };

  const getRarityColor = (rarity: string) => {
    const colors = {
      common: 'bg-gray-500',
      rare: 'bg-blue-500',
      epic: 'bg-purple-500',
      legendary: 'bg-orange-500',
      mythic: 'bg-red-500',
      supreme: 'bg-yellow-500'
    };
    return colors[rarity as keyof typeof colors] || 'bg-gray-500';
  };

  const getRarityIcon = (rarity: string) => {
    const icons = {
      common: Shield,
      rare: Star,
      epic: Zap,
      legendary: Crown,
      mythic: Gem,
      supreme: Sparkles
    };
    return icons[rarity as keyof typeof icons] || Shield;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Gerenciar NFTs</h2>
          <p className="text-slate-400">
            {language === 'pt' ? 'Gerencie a coleção de NFTs do projeto' : 'Manage the project NFT collection'}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={loadNFTs}
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            Recarregar
          </Button>
          <Button
            onClick={createNFT}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Novo NFT
          </Button>
          <Button
            onClick={saveNFTs}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Salvando...' : 'Salvar Todos'}
          </Button>
        </div>
      </div>

      {/* NFT Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {nfts.map((nft) => {
          const RarityIcon = getRarityIcon(nft.rarity);
          const rarityOption = rarityOptions.find(opt => opt.value === nft.rarity);
          
          return (
                         <Card 
               key={nft.id} 
               className={`bg-slate-800/50 border-slate-700 transition-all duration-300 cursor-pointer hover:bg-slate-800/70 ${
                 isNFTExpanded(nft.id!) ? 'ring-2 ring-nutria-purple/50' : ''
               }`}
               onClick={() => toggleNFTExpansion(nft.id!)}
             >
               <CardHeader className="pb-3">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center space-x-2">
                     <Badge className={`${getRarityColor(nft.rarity)} text-white`}>
                       <RarityIcon className="h-3 w-3 mr-1" />
                       {rarityOption?.label}
                     </Badge>
                     <Badge variant={nft.active ? "default" : "secondary"}>
                       {nft.active ? 'Ativo' : 'Inativo'}
                     </Badge>
                   </div>
                   <div className="flex items-center space-x-2">
                     <Button
                       size="sm"
                       variant="outline"
                       onClick={(e) => {
                         e.stopPropagation();
                         setEditingNFT(nft);
                       }}
                       className="h-8 w-8 p-0"
                     >
                       <Edit className="h-3 w-3" />
                     </Button>
                     <Button
                       size="sm"
                       variant="outline"
                       onClick={(e) => {
                         e.stopPropagation();
                         deleteNFT(nft.id!);
                       }}
                       className="h-8 w-8 p-0 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
                     >
                       <Trash2 className="h-3 w-3" />
                     </Button>
                   </div>
                 </div>
                 
                 {/* Resumo compacto sempre visível */}
                 <div className="mt-3 p-3 bg-slate-700/30 rounded-lg">
                   <div className="flex items-center justify-between text-sm">
                     <div className="flex items-center space-x-4">
                       <span className="text-slate-300">
                         <strong>Supply:</strong> {nft.supply.toLocaleString()}
                       </span>
                       <span className="text-green-400">
                         <strong>Preço:</strong> {nft.price} USDC
                       </span>
                       <span className="text-slate-300">
                         <strong>Utilidades:</strong> {nft.utilities.length}
                       </span>
                     </div>
                     <div className="flex items-center space-x-2">
                       <span className="text-slate-400 text-xs">
                         {isNFTExpanded(nft.id!) ? 'Clique para recolher' : 'Clique para expandir'}
                       </span>
                       <div className={`w-4 h-4 transition-transform duration-300 ${
                         isNFTExpanded(nft.id!) ? 'rotate-180' : ''
                       }`}>
                         <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                         </svg>
                       </div>
                     </div>
                   </div>
                 </div>
               </CardHeader>
               
               {/* Conteúdo expansível */}
               <div className={`transition-all duration-300 overflow-hidden ${
                 isNFTExpanded(nft.id!) ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
               }`}>
                 <CardContent className="space-y-4 pt-0">
                {/* Nome */}
                <div className="space-y-2">
                  <Label className="text-white text-sm">
                    {language === 'pt' ? 'Nome (PT)' : 'Name (PT)'}
                  </Label>
                  <Input
                    value={nft.name}
                    onChange={(e) => updateNFT(nft.id!, { name: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-white text-sm">
                    {language === 'pt' ? 'Nome (EN)' : 'Name (EN)'}
                  </Label>
                  <Input
                    value={nft.name_en}
                    onChange={(e) => updateNFT(nft.id!, { name_en: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                {/* Descrição */}
                <div className="space-y-2">
                  <Label className="text-white text-sm">
                    {language === 'pt' ? 'Descrição (PT)' : 'Description (PT)'}
                  </Label>
                  <Textarea
                    value={nft.description}
                    onChange={(e) => updateNFT(nft.id!, { description: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    rows={2}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="text-white text-sm">
                    {language === 'pt' ? 'Descrição (EN)' : 'Description (EN)'}
                  </Label>
                  <Textarea
                    value={nft.description_en}
                    onChange={(e) => updateNFT(nft.id!, { description_en: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    rows={2}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>

                {/* Raridade, Supply e Preço */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white text-sm">Raridade</Label>
                    <Select
                      value={nft.rarity}
                      onValueChange={(value: any) => updateNFT(nft.id!, { rarity: value })}
                    >
                      <SelectTrigger 
                        className="bg-slate-700 border-slate-600 text-white"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-700 border-slate-600">
                        {rarityOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center space-x-2">
                              <div className={`w-3 h-3 rounded-full ${option.color}`} />
                              <span>{option.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-white text-sm">Supply</Label>
                    <Input
                      type="number"
                      value={nft.supply}
                      onChange={(e) => updateNFT(nft.id!, { supply: parseInt(e.target.value) || 0 })}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label className="text-white text-sm">Preço (USDC)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={nft.price}
                      onChange={(e) => updateNFT(nft.id!, { price: parseFloat(e.target.value) || 0 })}
                      onClick={(e) => e.stopPropagation()}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>

                                 {/* Upload de Imagem */}
                 <div className="space-y-2">
                   <Label className="text-white text-sm">
                     {language === 'pt' ? 'Imagem do NFT' : 'NFT Image'}
                   </Label>
                   <div className="space-y-2">
                     {/* Input de arquivo melhorado */}
                     <div className="relative">
                       <Input
                         type="file"
                         accept="image/*"
                         onChange={(e) => {
                           const file = e.target.files?.[0];
                           if (file) {
                             handleImageUpload(nft.id!, file);
                           }
                         }}
                         onClick={(e) => e.stopPropagation()}
                         className="bg-slate-700 border-slate-600 text-white file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-slate-600 file:text-white hover:file:bg-slate-500 transition-colors cursor-pointer"
                       />
                     </div>
                     
                     {/* Preview da imagem */}
                     {nft.image_url && (
                       <div className="flex items-center space-x-3">
                         <div className="w-20 h-20 rounded-lg overflow-hidden border-2 border-slate-600 bg-slate-700">
                           <img 
                             src={nft.image_url} 
                             alt="NFT Preview" 
                             className="w-full h-full object-cover"
                           />
                         </div>
                         <div className="text-sm text-slate-400">
                           <p>Imagem carregada</p>
                           <p className="text-xs">Clique para alterar</p>
                         </div>
                       </div>
                     )}
                   </div>
                 </div>

                 {/* Utilidades (PT) */}
                 <div className="space-y-2">
                   <Label className="text-white text-sm">
                     {language === 'pt' ? 'Utilidades (PT)' : 'Utilities (PT)'}
                   </Label>
                   <div className="space-y-2">
                     {utilityOptionsPT.map((utilityPT, index) => {
                       const utilityEN = utilityOptionsEN[index];
                       return (
                         <div key={utilityPT} className="flex items-center space-x-2">
                           <input
                             type="checkbox"
                             id={`${nft.id}-${utilityPT}-pt`}
                             checked={nft.utilities.includes(utilityPT)}
                             onChange={(e) => {
                               if (e.target.checked) {
                                 updateNFT(nft.id!, { 
                                   utilities: [...nft.utilities, utilityPT],
                                   utilities_en: [...nft.utilities_en, utilityEN]
                                 });
                               } else {
                                 updateNFT(nft.id!, { 
                                   utilities: nft.utilities.filter(u => u !== utilityPT),
                                   utilities_en: nft.utilities_en.filter(u => u !== utilityEN)
                                 });
                               }
                             }}
                             onClick={(e) => e.stopPropagation()}
                             className="w-4 h-4 text-nutria-purple bg-slate-700 border-slate-600 rounded focus:ring-nutria-purple focus:ring-2"
                           />
                           <Label 
                             htmlFor={`${nft.id}-${utilityPT}-pt`}
                             className="text-sm text-slate-300 cursor-pointer"
                           >
                             {utilityPT}
                           </Label>
                         </div>
                       );
                     })}
                   </div>
                 </div>

                 {/* Utilidades (EN) */}
                 <div className="space-y-2">
                   <Label className="text-white text-sm">
                     {language === 'pt' ? 'Utilidades (EN)' : 'Utilities (EN)'}
                   </Label>
                   <div className="space-y-2">
                     {utilityOptionsEN.map((utilityEN, index) => {
                       const utilityPT = utilityOptionsPT[index];
                       return (
                         <div key={utilityEN} className="flex items-center space-x-2">
                           <input
                             type="checkbox"
                             id={`${nft.id}-${utilityEN}-en`}
                             checked={nft.utilities_en.includes(utilityEN)}
                             onChange={(e) => {
                               if (e.target.checked) {
                                 updateNFT(nft.id!, { 
                                   utilities_en: [...nft.utilities_en, utilityEN],
                                   utilities: [...nft.utilities, utilityPT]
                                 });
                               } else {
                                 updateNFT(nft.id!, { 
                                   utilities_en: nft.utilities_en.filter(u => u !== utilityEN),
                                   utilities: nft.utilities.filter(u => u !== utilityPT)
                                 });
                               }
                             }}
                             onClick={(e) => e.stopPropagation()}
                             className="w-4 h-4 text-nutria-purple bg-slate-700 border-slate-600 rounded focus:ring-nutria-purple focus:ring-2"
                           />
                           <Label 
                             htmlFor={`${nft.id}-${utilityEN}-en`}
                             className="text-sm text-slate-300 cursor-pointer"
                           >
                             {utilityEN}
                           </Label>
                         </div>
                       );
                     })}
                   </div>
                 </div>

                 {/* Status */}
                 <div className="flex items-center justify-between">
                   <Label className="text-white text-sm">Ativo</Label>
                   <Switch
                     checked={nft.active}
                     onCheckedChange={() => toggleNFTStatus(nft.id!)}
                     onClick={(e) => e.stopPropagation()}
                   />
                 </div>
               </CardContent>
             </div>
           </Card>
          );
        })}
      </div>

      {/* Info */}
      <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
        <p className="text-blue-300 text-sm text-center">
          💡 <strong>Dica:</strong> Os NFTs configurados aqui aparecerão automaticamente na seção NFT da home. 
          Salve as alterações para aplicar as mudanças.
        </p>
      </div>
    </div>
  );
}
