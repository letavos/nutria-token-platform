
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/LanguageContext';
import { toast } from 'sonner';
import { Mail, CheckCircle } from 'lucide-react';

export function NewsletterSection() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Por favor, insira um email válido');
      return;
    }

    setIsLoading(true);
    
    // Simular chamada para API de newsletter
    try {
      // Aqui você pode integrar com seu provedor de newsletter (Mailchimp, ConvertKit, etc.)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsSubscribed(true);
      toast.success('Inscrição realizada com sucesso!');
      setEmail('');
    } catch (error) {
      toast.error('Erro ao se inscrever. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubscribed) {
    return (
      <section className="py-20 bg-gradient-to-r from-nutria-green/10 to-nutria-orange/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-6">
              <CheckCircle className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gradient mb-4">
              Obrigado por se inscrever!
            </h2>
            <p className="text-lg text-muted-foreground">
              Você receberá as últimas novidades do Nutria Token em seu email.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-r from-nutria-green/10 to-nutria-orange/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-nutria-green rounded-full mb-6">
            <Mail className="h-8 w-8 text-white" />
          </div>
          
          <h2 className="text-3xl font-bold text-gradient mb-4">
            Fique por dentro das novidades
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8">
            Receba as últimas atualizações sobre o Nutria Token, eventos exclusivos 
            e oportunidades de participar do nosso ecossistema.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Seu melhor email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button 
              type="submit" 
              disabled={isLoading}
              className="bg-nutria-green hover:bg-nutria-green/90 text-white px-8"
            >
              {isLoading ? 'Inscrevendo...' : 'Inscrever-se'}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground mt-4">
            Prometemos não fazer spam. Você pode cancelar a inscrição a qualquer momento.
          </p>
        </div>
      </div>
    </section>
  );
}
