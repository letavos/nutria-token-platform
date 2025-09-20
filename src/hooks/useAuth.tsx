
import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, username?: string, referralCode?: string) => Promise<any>;
  signIn: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // Get initial session
    const initializeAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (isMounted) {
          if (error) {
            console.error('Error getting session:', error);
          } else {
            setSession(session);
            setUser(session?.user ?? null);
            if (session?.user?.id) {
              await checkAdminRole(session.user.id);
            }
          }
          setLoading(false);
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.email);
        
        if (isMounted) {
          setSession(session);
          setUser(session?.user ?? null);
          
          if (session?.user?.id) {
            setTimeout(() => {
              checkAdminRole(session.user!.id);
            }, 0);
          } else {
            setIsAdmin(false);
          }
          
          setLoading(false);
        }
      }
    );

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const checkAdminRole = async (userId: string) => {
    try {
      // Verificação real com a tabela user_roles do Supabase
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .eq('role', 'admin')
        .maybeSingle();
      
      if (error) {
        console.error('Error checking admin role:', error);
      }
      
      setIsAdmin(!!data);
      console.log('Admin check result from database:', { userId, isAdmin: !!data, data });
    } catch (error) {
      console.error('Error in checkAdminRole:', error);
      setIsAdmin(false);
    }
  };

  const signUp = async (email: string, password: string, username?: string, referralCode?: string) => {
    try {
      const metadata: any = {};
      if (username) metadata.username = username;
      if (referralCode) metadata.referral_code = referralCode;
      
      console.log('SignUp with metadata:', { email, username, referralCode, metadata });
      
      const redirectUrl = `${window.location.origin}/`;
      
      const result = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
          emailRedirectTo: redirectUrl
        }
      });

      console.log('SignUp result:', result);

      // Se signup foi bem-sucedido e temos um código de referência
      if (result.data.user && !result.error && referralCode) {
        console.log('Processing referral for user:', result.data.user.id, 'with code:', referralCode);
        
        // Aguardar um pouco para o trigger criar o perfil
        setTimeout(async () => {
          try {
            // Chamar função manual para processar referência
            const { data: processResult, error: processError } = await supabase
              .rpc('process_referral_manually', {
                referral_code_param: referralCode,
                new_user_id_param: result.data.user!.id
              });

            console.log('Manual referral processing result:', { processResult, processError });

            if (processError) {
              console.error('Error processing referral manually:', processError);
            } else if (processResult) {
              console.log('Referral processed successfully');
            } else {
              console.log('Referral code not found or already processed');
            }
          } catch (referralError) {
            console.error('Error in manual referral processing:', referralError);
          }
        }, 3000); // Aguardar 3 segundos para garantir que o perfil foi criado
      }

      return result;
    } catch (error) {
      console.error('SignUp error:', error);
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const result = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      });

      return result;
    } catch (error) {
      console.error('SignIn error:', error);
      return { error };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('SignOut error:', error);
      }
    } catch (error) {
      console.error('SignOut error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      session,
      loading,
      signUp,
      signIn,
      signOut,
      isAdmin
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
