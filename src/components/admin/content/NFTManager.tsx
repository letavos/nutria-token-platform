
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Plus, Edit, Trash2, Image } from 'lucide-react';
import { NFTCollection, jsonToLocalizedText, localizedTextToJson } from '@/types/database';
import { NFTImageUpload } from './NFTImageUpload';

export function NFTManager() {
  const [nfts, setNfts] = useState<NFTCollection[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingNft, setEditingNft] = useState<NFTCollection | null>(null);

  useEffect(() => {
    loadNfts();
  }, []);

  const loadNfts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('nft_collections')
        .select('*')
        .order('order_index');

      if (error) throw error;

      const formattedData = (data || []).map(item => ({
        ...item,
        name: jsonToLocalizedText(item.name),
        description: jsonToLocalizedText(item.description)
      }));

      setNfts(formattedData);
    } catch (error) {
      console.error('Error loading NFTs:', error);
      toast.error('Erro ao carregar NFTs');
    } finally {
      setLoading(false);
    }
  };

  const saveNft = async () => {
    if (!editingNft) return;

    try {
      const nftToSave = {
        ...editingNft,
        name: localizedTextToJson(editingNft.name),
        description: localizedTextToJson(editingNft.description)
      };

      if (editingNft.id) {
        const { error } = await supabase
          .from('nft_collections')
          .update(nftToSave)
          .eq('id', editingNft.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('nft_collections')
          .insert(nftToSave);
        if (error) throw error;
      }

      toast.success('NFT salvo com sucesso!');
      setEditingNft(null);
      setShowForm(false);
      loadNfts();
    } catch (error) {
      console.error('Error saving NFT:', error);
      toast.error('Erro ao salvar NFT');
    }
  };

  const deleteNft = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este NFT?')) return;
    
    try {
      const { error } = await supabase
        .from('nft_collections')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      
      toast.success('NFT excluído com sucesso!');
      loadNfts();
    } catch (error) {
      console.error('Error deleting NFT:', error);
      toast.error('Erro ao excluir NFT');
    }
  };

  const createNew = () => {
    setEditingNft({
      name: { pt: '', en: '' },
      description: { pt: '', en: '' },
      rarity: 'common',
      image_url: '',
      order_index: nfts.length,
      is_active: true
    });
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold">NFTs Collection</h4>
        <Button onClick={createNew}>
          <Plus className="h-4 w-4 mr-2" />
          Novo NFT
        </Button>
      </div>

      {showForm && editingNft && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Image className="h-5 w-5" />
              {editingNft.id ? 'Editar NFT' : 'Novo NFT'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Nome (PT)</Label>
                <Input
                  value={editingNft.name.pt}
                  onChange={(e) => setEditingNft(prev => prev ? {
                    ...prev,
                    name: { ...prev.name, pt: e.target.value }
                  } : null)}
                  placeholder="Nome em português"
                />
              </div>
              <div>
                <Label>Nome (EN)</Label>
                <Input
                  value={editingNft.name.en}
                  onChange={(e) => setEditingNft(prev => prev ? {
                    ...prev,
                    name: { ...prev.name, en: e.target.value }
                  } : null)}
                  placeholder="Name in English"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Descrição (PT)</Label>
                <Textarea
                  value={editingNft.description.pt}
                  onChange={(e) => setEditingNft(prev => prev ? {
                    ...prev,
                    description: { ...prev.description, pt: e.target.value }
                  } : null)}
                  placeholder="Descrição em português"
                  rows={3}
                />
              </div>
              <div>
                <Label>Descrição (EN)</Label>
                <Textarea
                  value={editingNft.description.en}
                  onChange={(e) => setEditingNft(prev => prev ? {
                    ...prev,
                    description: { ...prev.description, en: e.target.value }
                  } : null)}
                  placeholder="Description in English"
                  rows={3}
                />
              </div>
            </div>

            <div>
              <Label>Raridade</Label>
              <Input
                value={editingNft.rarity}
                onChange={(e) => setEditingNft(prev => prev ? { ...prev, rarity: e.target.value } : null)}
                placeholder="Common, Rare, Epic, Legendary, etc..."
              />
            </div>

            <NFTImageUpload
              currentImageUrl={editingNft.image_url}
              onImageUploaded={(url) => setEditingNft(prev => prev ? { ...prev, image_url: url } : null)}
              onImageRemoved={() => setEditingNft(prev => prev ? { ...prev, image_url: '' } : null)}
            />

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={editingNft.is_active}
                  onCheckedChange={(checked) => setEditingNft(prev => prev ? { ...prev, is_active: checked } : null)}
                />
                <Label>Ativo</Label>
              </div>
              <div className="flex gap-2">
                <Button onClick={saveNft} className="bg-primary">
                  Salvar NFT
                </Button>
                <Button variant="outline" onClick={() => { setEditingNft(null); setShowForm(false); }}>
                  Cancelar
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {nfts.map((nft) => (
          <Card key={nft.id} className="overflow-hidden">
            <CardContent className="p-6">
              <div className="flex gap-4">
                {/* Image Preview */}
                {nft.image_url && (
                  <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={nft.image_url} 
                      alt={nft.name.pt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-lg">{nft.name.pt}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{nft.description.pt}</p>
                      <div className="flex gap-2">
                        <Badge variant="outline">{nft.rarity}</Badge>
                        <Badge variant={nft.is_active ? 'default' : 'secondary'}>
                          {nft.is_active ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setEditingNft(nft);
                          setShowForm(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => nft.id && deleteNft(nft.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
