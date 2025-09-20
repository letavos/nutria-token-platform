// Configuração de exemplo para ThirdWeb
// Copie este arquivo para thirdweb.config.ts e preencha com seus dados reais

export const THIRDWEB_CONFIG_EXAMPLE = {
  // Configurações básicas do ThirdWeb
  clientId: "SUA_CLIENT_ID_AQUI", // Obtida no dashboard do ThirdWeb
  secretKey: "SUA_SECRET_KEY_AQUI", // Para operações server-side
  
  // Configurações de rede
  chain: "polygon", // ou "ethereum", "bsc", etc.
  chainId: 137, // 137 para Polygon, 1 para Ethereum
  rpcUrl: "https://polygon-rpc.com", // URL do RPC da rede
  explorerUrl: "https://polygonscan.com", // URL do explorer da rede
  
  // Configurações do contrato
  tokenAddress: "0x...", // Endereço do seu token ERC-20
  presaleContract: "0x...", // Endereço do contrato de presale
  
  // Configurações da presale
  tokenPrice: 0.001, // Preço do token em USD
  bonusPercentage: 20, // Bônus em %
  minBuy: 0.01, // Compra mínima em ETH/MATIC
  maxBuy: 10, // Compra máxima em ETH/MATIC
  
  // Datas da presale
  startDate: "2024-01-15T10:00:00Z",
  endDate: "2024-02-15T10:00:00Z",
  claimDate: "2024-03-01T10:00:00Z",
  
  // Configurações de vesting
  vestingSchedule: "Linear 12 months",
  cliffPeriod: 3, // meses
};

// ABI exemplo para contrato de presale
export const PRESALE_CONTRACT_ABI = [
  // Funções básicas que o contrato deve ter
  "function buy() external payable",
  "function getTokenPrice() external view returns (uint256)",
  "function getBonusPercentage() external view returns (uint256)",
  "function getTotalRaised() external view returns (uint256)",
  "function getParticipants() external view returns (uint256)",
  "function getStartDate() external view returns (uint256)",
  "function getEndDate() external view returns (uint256)",
  "function getMinBuy() external view returns (uint256)",
  "function getMaxBuy() external view returns (uint256)",
  "function getTargetAmount() external view returns (uint256)",
  
  // Eventos
  "event TokensPurchased(address indexed buyer, uint256 amount, uint256 tokens)",
  "event PresaleStarted(uint256 startTime)",
  "event PresaleEnded(uint256 endTime)",
];

// ABI exemplo para token ERC-20
export const TOKEN_CONTRACT_ABI = [
  // Funções básicas ERC-20
  "function name() external view returns (string)",
  "function symbol() external view returns (string)",
  "function decimals() external view returns (uint8)",
  "function totalSupply() external view returns (uint256)",
  "function balanceOf(address account) external view returns (uint256)",
  "function transfer(address to, uint256 amount) external returns (bool)",
  "function allowance(address owner, address spender) external view returns (uint256)",
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) external returns (bool)",
  
  // Eventos ERC-20
  "event Transfer(address indexed from, address indexed to, uint256 value)",
  "event Approval(address indexed owner, address indexed spender, uint256 value)",
];

// Redes suportadas
export const SUPPORTED_NETWORKS = {
  ethereum: {
    chainId: 1,
    name: "Ethereum",
    rpcUrl: "https://ethereum.publicnode.com",
    explorerUrl: "https://etherscan.io",
    nativeCurrency: { name: "Ethereum", symbol: "ETH", decimals: 18 },
  },
  polygon: {
    chainId: 137,
    name: "Polygon",
    rpcUrl: "https://polygon-rpc.com",
    explorerUrl: "https://polygonscan.com",
    nativeCurrency: { name: "Polygon", symbol: "MATIC", decimals: 18 },
  },
  bsc: {
    chainId: 56,
    name: "BSC",
    rpcUrl: "https://bsc-dataseed.binance.org",
    explorerUrl: "https://bscscan.com",
    nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
  },
};

// Instruções de configuração
export const SETUP_INSTRUCTIONS = `
🚀 COMO CONFIGURAR O THIRDWEB PARA PRODUÇÃO:

1. 📝 Criar conta no ThirdWeb:
   - Acesse: https://thirdweb.com/dashboard
   - Faça login/cadastro
   - Crie um novo projeto

2. 🔑 Obter credenciais:
   - Client ID: No dashboard > Settings > API Keys
   - Secret Key: No dashboard > Settings > API Keys (guarde com segurança!)

3. 📋 Deploy dos contratos:
   - Use o ThirdWeb Deploy para fazer deploy do seu token ERC-20
   - Use o ThirdWeb Deploy para fazer deploy do contrato de presale
   - Anote os endereços dos contratos

4. ⚙️ Configurar no Admin:
   - Acesse Admin > Presale
   - Preencha todos os campos com os dados reais
   - Ative a página ThirdWeb
   - Salve as configurações

5. 🧪 Testar na testnet primeiro:
   - Use Mumbai (Polygon testnet) ou Goerli (Ethereum testnet)
   - Teste todas as funcionalidades
   - Só depois migre para mainnet

6. 🔐 Segurança:
   - NUNCA exponha a Secret Key no frontend
   - Use variáveis de ambiente para dados sensíveis
   - Faça auditoria dos contratos antes de usar em produção

7. 📊 Monitoramento:
   - Configure webhooks para atualizações em tempo real
   - Monitore as transações via explorer
   - Acompanhe métricas no dashboard do ThirdWeb
`;
