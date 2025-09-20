import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface PresaleContextType {
  presalePageVisible: boolean;
  setPresalePageVisible: (visible: boolean) => void;
  togglePresalePageVisibility: () => void;
}

const PresaleContext = createContext<PresaleContextType | undefined>(undefined);

export const usePresale = () => {
  const context = useContext(PresaleContext);
  if (context === undefined) {
    throw new Error('usePresale must be used within a PresaleProvider');
  }
  return context;
};

interface PresaleProviderProps {
  children: ReactNode;
}

export const PresaleProvider: React.FC<PresaleProviderProps> = ({ children }) => {
  // Carregar estado inicial do localStorage baseado nas configurações da presale
  const [presalePageVisible, setPresalePageVisible] = useState(() => {
    try {
      // Verificar se há configurações da presale salvas
      const presaleConfig = localStorage.getItem('presale_config');
      if (presaleConfig) {
        const config = JSON.parse(presaleConfig);
        return config.thirdweb_page_active || false;
      }
      
      // Fallback para o estado anterior
      const saved = localStorage.getItem('presalePageVisible');
      return saved ? JSON.parse(saved) : false; // Padrão: desativado
    } catch (error) {
      console.error('Erro ao carregar estado da página presale:', error);
      return false; // Valor padrão em caso de erro
    }
  });

  // Monitorar mudanças nas configurações da presale
  useEffect(() => {
    const checkPresaleConfig = () => {
      try {
        const presaleConfig = localStorage.getItem('presale_config');
        if (presaleConfig) {
          const config = JSON.parse(presaleConfig);
          const shouldBeVisible = config.thirdweb_page_active || false;
          if (shouldBeVisible !== presalePageVisible) {
            setPresalePageVisible(shouldBeVisible);
          }
        }
      } catch (error) {
        console.error('Erro ao verificar configurações da presale:', error);
      }
    };

    // Verificar a cada segundo se as configurações mudaram
    const interval = setInterval(checkPresaleConfig, 1000);
    
    return () => clearInterval(interval);
  }, [presalePageVisible]);

  // Salvar estado no localStorage sempre que mudar
  useEffect(() => {
    try {
      localStorage.setItem('presalePageVisible', JSON.stringify(presalePageVisible));
    } catch (error) {
      console.error('Erro ao salvar estado da página presale:', error);
    }
  }, [presalePageVisible]);

  const togglePresalePageVisibility = () => {
    const newStatus = !presalePageVisible;
    setPresalePageVisible(newStatus);
    
    // Atualizar também as configurações da presale
    try {
      const presaleConfig = localStorage.getItem('presale_config');
      if (presaleConfig) {
        const config = JSON.parse(presaleConfig);
        config.thirdweb_page_active = newStatus;
        config.updated_at = new Date().toISOString();
        localStorage.setItem('presale_config', JSON.stringify(config));
      }
    } catch (error) {
      console.error('Erro ao atualizar configurações da presale:', error);
    }
  };

  return (
    <PresaleContext.Provider value={{
      presalePageVisible,
      setPresalePageVisible,
      togglePresalePageVisibility
    }}>
      {children}
    </PresaleContext.Provider>
  );
};
