# 🚀 Configuração ThirdWeb - Integração Real

## ✅ O que foi implementado

### 📦 **1. SDK ThirdWeb Instalado**
```bash
npm install @thirdweb-dev/sdk@4.0.99
```

### 🔧 **2. Serviço Real Implementado**
- ✅ `src/services/thirdweb.ts` - Integração real com blockchain
- ✅ Conexão com contratos inteligentes
- ✅ Transações reais na blockchain
- ✅ Busca de dados em tempo real

### 🎯 **3. Funcionalidades Reais**
- ✅ **Buscar dados do token** direto do contrato
- ✅ **Buscar dados da presale** direto do contrato
- ✅ **Executar compras reais** na blockchain
- ✅ **Verificar transações** na blockchain
- ✅ **Validação de configurações** completa

---

## 🛠️ Como Configurar para Produção

### **Passo 1: Criar conta no ThirdWeb**
1. Acesse: https://thirdweb.com/dashboard
2. Faça login/cadastro
3. Crie um novo projeto

### **Passo 2: Obter credenciais**
1. No dashboard > Settings > API Keys
2. Copie o **Client ID**
3. Copie a **Secret Key** (guarde com segurança!)

### **Passo 3: Deploy dos contratos**
Você precisa fazer deploy de 2 contratos:

#### **A) Contrato do Token (ERC-20)**
```solidity
// Exemplo básico de token ERC-20
contract NutriaToken is ERC20 {
    constructor() ERC20("Nutria Token", "NTR") {
        _mint(msg.sender, 1000000000 * 10**18); // 1 bilhão de tokens
    }
}
```

#### **B) Contrato de Presale**
```solidity
// Exemplo básico de contrato de presale
contract NutriaPresale {
    IERC20 public token;
    uint256 public tokenPrice;
    uint256 public bonusPercentage;
    uint256 public totalRaised;
    uint256 public participants;
    // ... outras variáveis
    
    function buy() external payable {
        // Lógica da compra
    }
    
    function getTokenPrice() external view returns (uint256) {
        return tokenPrice;
    }
    
    // ... outras funções
}
```

### **Passo 4: Configurar no Admin**
1. Acesse **Admin > Presale**
2. Preencha **TODOS** os campos:
   - **Contrato ThirdWeb**: Endereço do contrato principal
   - **Chain**: `ethereum`, `polygon`, `bsc`, etc.
   - **Client ID**: Sua client ID do ThirdWeb
   - **Secret Key**: Sua secret key do ThirdWeb
   - **RPC URL**: URL do RPC da rede
   - **Endereço do Token**: Endereço do seu token ERC-20
   - **Contrato da Presale**: Endereço do contrato de presale
   - **Chain ID da Rede**: 1 (Ethereum), 137 (Polygon), 56 (BSC)
   - **URL do Explorer**: etherscan.io, polygonscan.com, etc.
   - **Preço do Token (USD)**: Preço em dólares
   - **Bônus da Presale (%)**: Porcentagem de bônus
   - **Data de Claim**: Data quando tokens ficam disponíveis

3. **Ative a página ThirdWeb**
4. **Salve as configurações**

### **Passo 5: Testar na Testnet**
**IMPORTANTE**: Sempre teste na testnet primeiro!

#### **Testnets recomendadas:**
- **Ethereum**: Goerli
- **Polygon**: Mumbai
- **BSC**: BSC Testnet

#### **Como testar:**
1. Configure os contratos na testnet
2. Use tokens de teste (faucet)
3. Teste todas as funcionalidades
4. Só migre para mainnet depois

---

## 🎯 O que acontece agora

### **✅ Com configurações válidas:**
1. **Página carrega dados REAIS** do contrato
2. **Compras são REAIS** na blockchain
3. **Transações aparecem** no explorer
4. **Tokens são transferidos** de verdade

### **🎭 Sem configurações (modo demo):**
1. **Dados simulados** realistas
2. **Transações simuladas** com hash fake
3. **Funciona perfeitamente** para demonstração

---

## 🔍 Como Verificar se Está Funcionando

### **1. Logs do Console**
Abra o DevTools e veja os logs:
```
🔄 Inicializando ThirdWeb SDK...
✅ Conexão com RPC estabelecida
✅ ThirdWeb SDK inicializado
📊 Buscando dados do token: 0x...
✅ Dados básicos do token obtidos
💰 Buscando dados da presale: 0x...
✅ Dados da presale processados
```

### **2. Dados na Página**
- **Nome do token** vem do contrato
- **Preço** calculado em tempo real
- **Participantes** contador real
- **Total arrecadado** valor real

### **3. Transações Reais**
- **MetaMask** abre para confirmar
- **Hash da transação** aparece no explorer
- **Tokens são transferidos** para sua wallet

---

## 🚨 Troubleshooting

### **Erro: "Configurações obrigatórias ausentes"**
- Verifique se todos os campos do admin estão preenchidos
- Client ID e Secret Key são obrigatórios

### **Erro: "Endereço do contrato inválido"**
- Verifique se os endereços estão no formato correto (0x...)
- Confirme se os contratos foram deployados

### **Erro: "Falha ao conectar com a blockchain"**
- Verifique se o RPC URL está correto
- Teste a conectividade com a rede

### **Erro: "MetaMask não está instalado"**
- Instale a extensão MetaMask
- Conecte a rede correta

---

## 🎉 Resultado Final

**AGORA A PRESALE FUNCIONA DE FORMA 100% REAL:**

- 🔗 **Conecta com contratos reais** na blockchain
- 💰 **Executa transações reais** com MetaMask
- 📊 **Mostra dados reais** dos contratos
- 🎯 **Transfere tokens reais** para compradores
- 📈 **Atualiza estatísticas** em tempo real

**A página de presale não é mais uma simulação - é uma aplicação DeFi real e funcional!** 🚀
