# 🚀 Deploy no Vercel - Nutria Token

## 📋 Checklist de Deploy

### ✅ Pré-requisitos
- [x] Projeto buildado com sucesso (`npm run build`)
- [x] Arquivo `vercel.json` configurado
- [x] Otimizações de build aplicadas
- [x] Pasta `dist` gerada

### 🔧 Configurações do Vercel

#### **Framework Preset**: Vite
#### **Build Command**: `npm run build`
#### **Output Directory**: `dist`
#### **Install Command**: `npm install`

### 🌐 Variáveis de Ambiente (se necessário)

Configure no painel do Vercel (Settings > Environment Variables):

```
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
VITE_THIRDWEB_CLIENT_ID=seu_client_id_thirdweb
VITE_THIRDWEB_SECRET_KEY=sua_secret_key_thirdweb
```

### 📁 Estrutura de Arquivos

```
nutrias-web-glow-main/
├── dist/                    # ← Pasta de build (upload para Vercel)
├── src/                     # ← Código fonte
├── public/                  # ← Arquivos estáticos
├── vercel.json             # ← Configuração do Vercel
├── package.json            # ← Dependências
└── vite.config.ts          # ← Configuração do Vite
```

### 🚀 Passos para Deploy

1. **Acesse**: https://vercel.com
2. **Faça login** com GitHub/GitLab/Email
3. **Clique em "New Project"**
4. **Escolha uma opção**:
   - **GitHub**: Conecte o repositório
   - **Upload**: Faça upload da pasta `dist`
5. **Configure as variáveis de ambiente** (se necessário)
6. **Clique em "Deploy"**
7. **Aguarde 2-5 minutos**
8. **Seu site estará online!** 🎉

### 🔄 Deploy Automático

Se conectou via GitHub:
- **Push para main** = Deploy automático
- **Pull Request** = Preview automático
- **Branch específica** = Deploy da branch

### 📊 Monitoramento

- **Analytics**: Vercel Analytics (gratuito)
- **Performance**: Core Web Vitals
- **Uptime**: 99.9% garantido
- **CDN**: Global (Edge Network)

### 🛠️ Comandos Úteis

```bash
# Build local
npm run build

# Preview local
npm run preview

# Deploy manual (se usando Vercel CLI)
vercel --prod
```

### 🎯 URLs de Exemplo

- **Produção**: `https://nutria-token.vercel.app`
- **Preview**: `https://nutria-token-git-branch.vercel.app`
- **Custom Domain**: `https://nutriatoken.com`

### ⚡ Otimizações Aplicadas

- ✅ **Code Splitting**: Chunks otimizados
- ✅ **Tree Shaking**: Código não utilizado removido
- ✅ **Minificação**: CSS e JS minificados
- ✅ **Gzip**: Compressão automática
- ✅ **CDN**: Distribuição global
- ✅ **Caching**: Headers otimizados

### 🐛 Troubleshooting

#### **Build Falha**
- Verifique se todas as dependências estão no `package.json`
- Execute `npm install` localmente
- Verifique se não há erros de TypeScript

#### **Site não carrega**
- Verifique as variáveis de ambiente
- Confirme se o `outputDirectory` está correto (`dist`)
- Verifique os logs no painel do Vercel

#### **Performance lenta**
- Ative Vercel Analytics
- Verifique Core Web Vitals
- Considere otimizar imagens

### 📞 Suporte

- **Vercel Docs**: https://vercel.com/docs
- **Vercel Support**: https://vercel.com/support
- **Community**: https://github.com/vercel/vercel/discussions

---

**🎉 Seu site Nutria Token estará online em minutos!**
