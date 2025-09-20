
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Wallet, Copy, Check, AlertCircle, Shield, ExternalLink, Loader2 } from 'lucide-react';

interface WalletConnectorProps {
  currentWallet?: string;
  isVerified?: boolean;
  onWalletUpdate: () => void;
}

interface WalletProvider {
  name: string;
  icon: string;
  connect: () => Promise<string | null>;
  signMessage: (message: string, address: string) => Promise<string | null>;
}

export function WalletConnector({ currentWallet, isVerified, onWalletUpdate }: WalletConnectorProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [walletAddress, setWalletAddress] = useState(currentWallet || '');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSigning, setIsSigning] = useState(false);
  const [isManualMode, setIsManualMode] = useState(false);
  const [showSignatureStep, setShowSignatureStep] = useState(false);
  const [pendingWalletAddress, setPendingWalletAddress] = useState<string>('');

  // Verificar se MetaMask está disponível
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false);

  useEffect(() => {
    setIsMetaMaskAvailable(!!window.ethereum);
  }, []);

  const validateWalletAddress = (address: string) => {
    const ethPattern = /^0x[a-fA-F0-9]{40}$/;
    return ethPattern.test(address);
  };

  // Conectar via MetaMask
  const connectMetaMask = async (): Promise<string | null> => {
    if (!window.ethereum) {
      toast.error('MetaMask não está instalado');
      return null;
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      });
      
      if (accounts && accounts.length > 0) {
        return accounts[0];
      }
      return null;
    } catch (error) {
      console.error('MetaMask connection error:', error);
      toast.error('Erro ao conectar MetaMask');
      return null;
    }
  };

  // Assinar mensagem via MetaMask
  const signMessageMetaMask = async (message: string, address: string): Promise<string | null> => {
    if (!window.ethereum) return null;

    try {
      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [message, address]
      });
      return signature;
    } catch (error) {
      console.error('MetaMask signature error:', error);
      toast.error('Erro ao assinar mensagem');
      return null;
    }
  };

  // Conectar wallet automaticamente
  const connectWalletAuto = async () => {
    setIsConnecting(true);
    try {
      const address = await connectMetaMask();
      if (address) {
        setPendingWalletAddress(address);
        setShowSignatureStep(true);
        toast.success('Carteira conectada! Agora assine para verificar.');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      toast.error('Erro ao conectar carteira');
    } finally {
      setIsConnecting(false);
    }
  };

  // Processar assinatura e verificar wallet
  const processWalletSignature = async () => {
    if (!pendingWalletAddress || !user?.id) return;

    setIsSigning(true);
    try {
      // Criar mensagem única para assinatura
      const message = `Verificar propriedade da wallet ${pendingWalletAddress} para usuário ${user.id} em ${new Date().toISOString()}`;
      
      // Solicitar assinatura
      const signature = await signMessageMetaMask(message, pendingWalletAddress);
      
      if (signature) {
        // Salvar wallet e assinatura no banco
        const { error } = await supabase
          .from('profiles')
          .update({
            wallet_address: pendingWalletAddress,
            wallet_verified: true,
            wallet_signature: signature,
            wallet_signature_message: message,
            wallet_provider: 'metamask'
          })
          .eq('id', user.id);

        if (error) {
          console.error('Error saving wallet:', error);
          toast.error('Erro ao salvar carteira');
        } else {
          toast.success('Carteira verificada com sucesso!');
          setWalletAddress(pendingWalletAddress);
          setShowSignatureStep(false);
          setPendingWalletAddress('');
          onWalletUpdate();
        }
      }
    } catch (error) {
      console.error('Error processing signature:', error);
      toast.error('Erro ao processar assinatura');
    } finally {
      setIsSigning(false);
    }
  };

  // Conectar wallet manualmente
  const connectWalletManually = async () => {
    if (!user?.id || !walletAddress.trim()) return;

    if (!validateWalletAddress(walletAddress.trim())) {
      toast.error('Endereço de carteira inválido');
      return;
    }

    setPendingWalletAddress(walletAddress.trim());
    setShowSignatureStep(true);
    toast.info('Endereço inserido! Agora assine para verificar.');
  };

  // Desconectar wallet
  const disconnectWallet = async () => {
    if (!user?.id) return;

    setIsConnecting(true);
    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          wallet_address: null,
          wallet_verified: false,
          wallet_signature: null,
          wallet_signature_message: null,
          wallet_provider: null
        })
        .eq('id', user.id);

      if (error) {
        console.error('Error disconnecting wallet:', error);
        toast.error('Erro ao desconectar carteira');
      } else {
        toast.success('Carteira desconectada!');
        setWalletAddress('');
        setShowSignatureStep(false);
        setPendingWalletAddress('');
        onWalletUpdate();
      }
    } catch (error) {
      console.error('Error disconnecting wallet:', error);
      toast.error('Erro ao desconectar carteira');
    } finally {
      setIsConnecting(false);
    }
  };

  const copyWalletAddress = () => {
    if (currentWallet) {
      navigator.clipboard.writeText(currentWallet);
      toast.success('Endereço copiado!');
    }
  };

  // Se está no passo de assinatura
  if (showSignatureStep) {
    return (
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Shield className="h-5 w-5 text-blue-400" />
            Verificar Carteira EVM
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-5 w-5 text-blue-400" />
              <span className="text-blue-300 font-semibold">Passo de Verificação</span>
            </div>
            <p className="text-sm text-blue-200">
              Para verificar que você realmente possui a wallet <strong>{pendingWalletAddress.slice(0, 6)}...{pendingWalletAddress.slice(-4)}</strong>, 
              você precisa assinar uma mensagem usando sua carteira.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 p-3 bg-slate-700/50 rounded-lg">
              <Wallet className="h-5 w-5 text-green-400" />
              <div className="flex-1">
                <p className="text-sm text-slate-400">Carteira Pendente</p>
                <p className="font-mono text-sm text-white">
                  {pendingWalletAddress.slice(0, 6)}...{pendingWalletAddress.slice(-4)}
                </p>
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
              <p className="text-sm text-yellow-200">
                <strong>Próximo passo:</strong> Clique em "Assinar Mensagem" e confirme a transação na sua carteira.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={processWalletSignature}
              disabled={isSigning}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {isSigning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Assinando...
                </>
              ) : (
                <>
                  <Shield className="h-4 w-4 mr-2" />
                  Assinar Mensagem
                </>
              )}
            </Button>
            
            <Button
              variant="outline"
              onClick={() => {
                setShowSignatureStep(false);
                setPendingWalletAddress('');
              }}
              disabled={isSigning}
            >
              Cancelar
            </Button>
          </div>

          <div className="bg-slate-700/50 p-3 rounded-lg">
            <p className="text-xs text-slate-300">
              <strong>Por que assinar?</strong> A assinatura prova que você realmente possui a wallet, 
              garantindo segurança e permitindo acesso a funcionalidades exclusivas.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-800/50 border-slate-700">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Wallet className="h-5 w-5 text-purple-400" />
          Carteira EVM
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {currentWallet ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-slate-700/50 rounded-lg">
              {isVerified ? (
                <Check className="h-5 w-5 text-green-400" />
              ) : (
                <AlertCircle className="h-5 w-5 text-yellow-400" />
              )}
              <div className="flex-1">
                <p className="text-sm text-slate-400">
                  {isVerified ? 'Carteira Verificada' : 'Carteira Conectada (Não Verificada)'}
                </p>
                <p className="font-mono text-sm text-white">
                  {currentWallet.slice(0, 6)}...{currentWallet.slice(-4)}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={copyWalletAddress}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>

            {!isVerified && (
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3">
                <p className="text-sm text-yellow-200">
                  <strong>Atenção:</strong> Sua carteira não foi verificada. 
                  Para acessar funcionalidades exclusivas, você precisa assinar uma mensagem.
                </p>
              </div>
            )}
            
            <div className="flex gap-2">
              <Button
                variant="destructive"
                onClick={disconnectWallet}
                disabled={isConnecting}
                className="flex-1"
              >
                Desconectar
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Conectores Automáticos */}
            {isMetaMaskAvailable && (
              <div className="space-y-3">
                <Label>Conectar Automaticamente</Label>
                <Button
                  onClick={connectWalletAuto}
                  disabled={isConnecting}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  {isConnecting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Conectando...
                    </>
                  ) : (
                    <>
                      <img src="/metamask-fox.svg" alt="MetaMask" className="w-5 h-5 mr-2" />
                      Conectar MetaMask
                    </>
                  )}
                </Button>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-slate-600" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-slate-800 px-2 text-slate-400">ou</span>
                  </div>
                </div>
              </div>
            )}

            {/* Conector Manual */}
            <div className="space-y-2">
              <Label htmlFor="wallet">Endereço da Carteira (Manual)</Label>
              <Input
                id="wallet"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
                placeholder="0x... (endereço EVM)"
                className="bg-slate-700 border-slate-600 text-white font-mono"
              />
              <p className="text-xs text-slate-400">
                Suportamos carteiras EVM: Ethereum, Polygon, BSC, Avalanche e outras redes compatíveis
              </p>
            </div>

            <Button
              onClick={connectWalletManually}
              disabled={isConnecting || !walletAddress.trim()}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              {isConnecting ? 'Conectando...' : 'Conectar Manualmente'}
            </Button>

            <div className="bg-slate-700/50 p-3 rounded-lg">
              <p className="text-xs text-slate-300">
                <strong>Importante:</strong> Conectar sua carteira EVM permite participar de recompensas especiais, 
                validar sua identidade na plataforma e acessar funcionalidades exclusivas. 
                Recomendamos usar a rede Polygon para transações mais baratas.
              </p>
            </div>

            {/* Links úteis */}
            <div className="flex gap-2 text-xs">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open('https://metamask.io/download/', '_blank')}
                className="text-blue-400 hover:text-blue-300"
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Instalar MetaMask
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open('https://polygon.technology/', '_blank')}
                className="text-blue-400 hover:text-blue-300"
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Sobre Polygon
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

