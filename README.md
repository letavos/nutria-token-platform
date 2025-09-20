# 🐾 Nutria Token - Plataforma Web

Uma plataforma completa para o token Nutria, incluindo sistema de presale, gamificação, NFT, airdrop e muito mais!

## 🚀 Tecnologias

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Radix UI + Shadcn/ui
- **Backend**: Supabase
- **Blockchain**: Thirdweb
- **Deploy**: Vercel

## ✨ Funcionalidades

### 🏠 **Home Page**
- Hero Section com animações
- Seção de Benefícios
- Tokenomics interativa
- Roadmap dinâmico
- FAQ expansível
- Sobre o projeto
- Comunidade e redes sociais

### 🎮 **Sistema de Gamificação**
- Dashboard do usuário
- Sistema de missões
- Ranking de usuários
- Pontuação em tempo real
- Sistema de referência

### 🎨 **NFT & Airdrop**
- Galeria de NFTs
- Sistema de airdrop
- Estatísticas da comunidade
- Estimativa de recompensas

### 🛒 **Presale**
- Interface de compra
- Integração com carteira
- Histórico de transações
- Sistema de referência

### ⚙️ **Admin Panel**
- Gerenciamento completo de conteúdo
- Analytics em tempo real
- Configurações do site
- Gerenciamento de usuários
- Sistema de missões

## 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/nutria-token.git

# Entre na pasta
cd nutria-token

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Execute o projeto
npm run dev
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local` com:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
VITE_THIRDWEB_CLIENT_ID=seu_client_id_thirdweb
VITE_THIRDWEB_SECRET_KEY=sua_secret_key_thirdweb
```

### Supabase

1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute as migrações em `supabase/migrations/`
3. Configure as políticas de RLS
4. Adicione as URLs no arquivo de ambiente

### Thirdweb

1. Crie uma conta no [Thirdweb](https://thirdweb.com)
2. Crie um projeto
3. Configure as chaves no arquivo de ambiente

## 📱 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte o repositório no [Vercel](https://vercel.com)
2. Configure as variáveis de ambiente
3. Deploy automático! 🎉

### Outras Plataformas

- **Netlify**: Upload da pasta `dist`
- **GitHub Pages**: Ação do GitHub
- **Firebase**: Firebase Hosting

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── admin/          # Painel administrativo
│   ├── auth/           # Autenticação
│   ├── ui/             # Componentes de UI
│   └── user/           # Dashboard do usuário
├── contexts/           # Contextos React
├── hooks/              # Hooks customizados
├── integrations/       # Integrações (Supabase, Thirdweb)
├── lib/                # Utilitários
├── pages/              # Páginas da aplicação
├── services/           # Serviços
└── types/              # Tipos TypeScript
```

## 🎨 Design System

- **Cores**: Paleta Nutria (verde, laranja, roxo, dourado)
- **Tipografia**: Inter + Poppins
- **Ícones**: Lucide React
- **Animações**: Tailwind CSS + Framer Motion

## 📊 Performance

- **Lighthouse Score**: 90+
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

- **Email**: suporte@nutriatoken.com
- **Discord**: [Comunidade Nutria](https://discord.gg/nutria)
- **Twitter**: [@NutriaToken](https://twitter.com/nutriatoken)

## 🎯 Roadmap

- [ ] Integração com mais carteiras
- [ ] Sistema de staking
- [ ] Marketplace de NFTs
- [ ] App mobile
- [ ] Integração com DeFi

---

**🐾 Feito com ❤️ pela comunidade Nutria**