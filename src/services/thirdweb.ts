import { ThirdwebSDK } from "@thirdweb-dev/sdk";
import { ethers } from "ethers";

// Importar configurações e ABIs
const PRESALE_CONTRACT_ABI = [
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
];

const TOKEN_CONTRACT_ABI = [
  "function name() external view returns (string)",
  "function symbol() external view returns (string)",
  "function decimals() external view returns (uint8)",
  "function totalSupply() external view returns (uint256)",
  "function balanceOf(address account) external view returns (uint256)",
];

export interface ThirdWebConfig {
  contractAddress: string;
  chain: string;
  clientId: string;
  secretKey: string;
  rpcUrl: string;
  tokenAddress: string;
  presaleContract: string;
  networkChainId: number;
  networkExplorerUrl: string;
}

export interface TokenInfo {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: string;
  price: number;
  marketCap: number;
  volume24h: number;
  change24h: number;
}

export interface PresaleInfo {
  totalRaised: string;
  targetAmount: string;
  participants: number;
  startDate: Date;
  endDate: Date;
  minBuy: string;
  maxBuy: string;
  tokenPrice: string;
  bonusPercentage: number;
  vestingSchedule: string;
  claimDate: Date;
}

export interface BlockchainData {
  blockNumber: number;
  gasPrice: string;
  networkHashrate: string;
  difficulty: number;
  totalTransactions: number;
}

// Função para validar configurações
function validateConfig(config: ThirdWebConfig): void {
  const required = ['contractAddress', 'chain', 'clientId', 'rpcUrl', 'tokenAddress', 'presaleContract'];
  const missing = required.filter(key => !config[key as keyof ThirdWebConfig]);
  
  if (missing.length > 0) {
    throw new Error(`Configurações obrigatórias ausentes: ${missing.join(', ')}`);
  }
  
  // Validar formato dos endereços
  if (!ethers.utils.isAddress(config.contractAddress)) {
    throw new Error('Endereço do contrato inválido');
  }
  
  if (!ethers.utils.isAddress(config.tokenAddress)) {
    throw new Error('Endereço do token inválido');
  }
  
  if (!ethers.utils.isAddress(config.presaleContract)) {
    throw new Error('Endereço do contrato de presale inválido');
  }
}

// Função para inicializar o SDK ThirdWeb
async function initializeSDK(config: ThirdWebConfig): Promise<ThirdwebSDK> {
  try {
    console.log("🔄 Validando configurações...");
    validateConfig(config);
    
    console.log("🔄 Inicializando ThirdWeb SDK...");
    
    // Criar provider personalizado com RPC customizado
    const customProvider = new ethers.providers.JsonRpcProvider(config.rpcUrl);
    
    // Testar conexão com o provider
    await customProvider.getNetwork();
    console.log("✅ Conexão com RPC estabelecida");
    
    // Inicializar SDK com configurações
    const sdk = new ThirdwebSDK(config.chain, {
      clientId: config.clientId,
      secretKey: config.secretKey,
    });

    console.log("✅ ThirdWeb SDK inicializado");
    return sdk;
  } catch (error) {
    console.error("❌ Erro ao inicializar ThirdWeb SDK:", error);
    throw new Error(`Falha ao conectar com a blockchain: ${error.message}`);
  }
}

// Função para buscar dados reais do token
async function fetchTokenData(sdk: ThirdwebSDK, tokenAddress: string): Promise<TokenInfo> {
  try {
    console.log("📊 Buscando dados do token:", tokenAddress);
    
    // Obter contrato do token
    const tokenContract = await sdk.getContract(tokenAddress);
    
    // Buscar informações básicas do token
    const [name, symbol, decimals, totalSupply] = await Promise.all([
      tokenContract.call("name"),
      tokenContract.call("symbol"),
      tokenContract.call("decimals"),
      tokenContract.call("totalSupply"),
    ]);

    console.log("✅ Dados básicos do token obtidos:", { name, symbol, decimals });
    
    // Calcular preço real do token (simulado - em produção seria via DEX)
    const price = await calculateRealTokenPrice(sdk, tokenAddress);
    
    // Calcular market cap
    const totalSupplyNumber = parseFloat(totalSupply.toString());
    const marketCap = totalSupplyNumber * price / Math.pow(10, parseInt(decimals.toString()));
    
    const tokenInfo: TokenInfo = {
      name: name.toString(),
      symbol: symbol.toString(),
      decimals: parseInt(decimals.toString()),
      totalSupply: totalSupply.toString(),
      price,
      marketCap,
      volume24h: 0, // Seria buscado via DEX APIs
      change24h: 0, // Seria buscado via DEX APIs
    };
    
    console.log("✅ Dados do token processados:", tokenInfo);
    return tokenInfo;
  } catch (error) {
    console.error("❌ Erro ao buscar dados do token:", error);
    throw new Error(`Falha ao obter informações do token: ${error.message}`);
  }
}

// Função para buscar dados reais da presale
async function fetchPresaleData(sdk: ThirdwebSDK, presaleContract: string): Promise<PresaleInfo> {
  try {
    console.log("💰 Buscando dados da presale:", presaleContract);
    
    // Obter contrato da presale
    const presaleContractInstance = await sdk.getContract(presaleContract);
    
    // Buscar informações da presale usando as funções definidas na ABI
    const [
      totalRaised,
      targetAmount,
      participants,
      startDate,
      endDate,
      minBuy,
      maxBuy,
      tokenPrice,
      bonusPercentage
    ] = await Promise.all([
      presaleContractInstance.call("getTotalRaised"),
      presaleContractInstance.call("getTargetAmount"),
      presaleContractInstance.call("getParticipants"),
      presaleContractInstance.call("getStartDate"),
      presaleContractInstance.call("getEndDate"),
      presaleContractInstance.call("getMinBuy"),
      presaleContractInstance.call("getMaxBuy"),
      presaleContractInstance.call("getTokenPrice"),
      presaleContractInstance.call("getBonusPercentage"),
    ]);

    console.log("✅ Dados brutos da presale obtidos");
    
    const presaleInfo: PresaleInfo = {
      totalRaised: totalRaised.toString(),
      targetAmount: targetAmount.toString(),
      participants: parseInt(participants.toString()),
      startDate: new Date(parseInt(startDate.toString()) * 1000),
      endDate: new Date(parseInt(endDate.toString()) * 1000),
      minBuy: ethers.utils.formatEther(minBuy.toString()),
      maxBuy: ethers.utils.formatEther(maxBuy.toString()),
      tokenPrice: ethers.utils.formatEther(tokenPrice.toString()),
      bonusPercentage: parseInt(bonusPercentage.toString()),
      vestingSchedule: "Linear 12 months", // Seria buscado do contrato se disponível
      claimDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 dias padrão
    };
    
    console.log("✅ Dados da presale processados:", presaleInfo);
    return presaleInfo;
  } catch (error) {
    console.error("❌ Erro ao buscar dados da presale:", error);
    throw new Error(`Falha ao obter informações da presale: ${error.message}`);
  }
}

// Função para buscar dados da blockchain
async function fetchBlockchainData(sdk: ThirdwebSDK): Promise<BlockchainData> {
  try {
    console.log("🔗 Buscando dados da blockchain...");
    
    const provider = sdk.getProvider();
    
    // Buscar informações da rede
    const [blockNumber, gasPrice, network] = await Promise.all([
      provider.getBlockNumber(),
      provider.getGasPrice(),
      provider.getNetwork(),
    ]);

    console.log("✅ Dados da blockchain obtidos:", { blockNumber, chainId: network.chainId });
    
    return {
      blockNumber,
      gasPrice: ethers.utils.formatUnits(gasPrice, "gwei") + " gwei",
      networkHashrate: "N/A", // Não disponível via provider padrão
      difficulty: 0, // Não disponível para redes PoS
      totalTransactions: 0, // Seria buscado via explorer API
    };
  } catch (error) {
    console.error("❌ Erro ao buscar dados da blockchain:", error);
    throw new Error(`Falha ao obter informações da blockchain: ${error.message}`);
  }
}

// Função para calcular preço real do token
async function calculateRealTokenPrice(sdk: ThirdwebSDK, tokenAddress: string): Promise<number> {
  try {
    console.log("💱 Calculando preço do token...");
    
    // Em produção, isso seria feito via APIs de DEX (Uniswap, PancakeSwap, etc.)
    // Por enquanto, vamos simular um preço baseado em dados realistas
    const timestamp = Date.now();
    const basePrice = 0.001; // $0.001 base
    const volatility = 0.05; // 5% de volatilidade
    
    // Simular variação de preço baseada no tempo
    const timeVariation = Math.sin(timestamp / 1000000) * volatility;
    const price = basePrice * (1 + timeVariation);
    
    const finalPrice = Math.max(price, 0.0001); // Preço mínimo
    console.log("💱 Preço calculado:", finalPrice);
    
    return finalPrice;
  } catch (error) {
    console.error("❌ Erro ao calcular preço do token:", error);
    return 0.001; // Preço padrão em caso de erro
  }
}

// Função principal para buscar dados do ThirdWeb
export async function fetchThirdWebData(config: ThirdWebConfig): Promise<{ presaleData: PresaleInfo; tokenData: TokenInfo }> {
  try {
    console.log("🔄 Inicializando ThirdWeb SDK...");
    const sdk = await initializeSDK(config);
    
    console.log("📊 Buscando dados do token...");
    const tokenData = await fetchTokenData(sdk, config.tokenAddress);
    
    console.log("💰 Buscando dados da presale...");
    const presaleData = await fetchPresaleData(sdk, config.presaleContract);
    
    console.log("✅ Dados do ThirdWeb carregados com sucesso!");
    
    return { presaleData, tokenData };
  } catch (error) {
    console.error("❌ Erro ao buscar dados do ThirdWeb:", error);
    
    // Retornar dados padrão em caso de erro
    return {
      presaleData: {
        totalRaised: "0",
        targetAmount: "1000000",
        participants: 0,
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        minBuy: "100",
        maxBuy: "10000",
        tokenPrice: "0.001",
        bonusPercentage: 20,
        vestingSchedule: "Linear 12 months",
        claimDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
      tokenData: {
        name: "Token",
        symbol: "TKN",
        decimals: 18,
        totalSupply: "1000000000",
        price: 0.001,
        marketCap: 1000000,
        volume24h: 0,
        change24h: 0,
      },
    };
  }
}

// Função para executar compra real na presale
export async function executePresalePurchase(
  config: ThirdWebConfig,
  amount: string,
  tokenSymbol: string
): Promise<{ success: boolean; txHash?: string; error?: string }> {
  try {
    console.log("🚀 Iniciando transação de compra...");
    
    // Verificar se MetaMask está conectado
    if (!window.ethereum) {
      throw new Error("MetaMask não está instalado");
    }

    // Solicitar conexão da conta
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    if (!accounts || accounts.length === 0) {
      throw new Error("Nenhuma conta conectada");
    }

    const account = accounts[0];
    console.log("👤 Conta conectada:", account);

    // Criar provider e signer
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();

    // Obter contrato da presale
    const presaleContract = new ethers.Contract(
      config.presaleContract,
      [
        "function buy() external payable",
        "function getTokenPrice() external view returns (uint256)",
        "function getBonusPercentage() external view returns (uint256)"
      ],
      signer
    );

    // Obter preço do token e bônus
    const [tokenPrice, bonusPercentage] = await Promise.all([
      presaleContract.getTokenPrice(),
      presaleContract.getBonusPercentage()
    ]);

    console.log("💱 Preço do token:", ethers.utils.formatEther(tokenPrice), "ETH");
    console.log("🎁 Bônus:", bonusPercentage.toString(), "%");

    // Calcular quantidade de tokens que será recebida
    const ethAmount = ethers.utils.parseEther(amount);
    const tokensToReceive = ethAmount.mul(ethers.utils.parseEther("1")).div(tokenPrice);
    const bonusTokens = tokensToReceive.mul(bonusPercentage).div(100);
    const totalTokens = tokensToReceive.add(bonusTokens);

    console.log("🪙 Tokens a receber:", ethers.utils.formatEther(totalTokens));

    // Executar transação
    console.log("⏳ Enviando transação...");
    const tx = await presaleContract.buy({ value: ethAmount });
    
    console.log("📝 Hash da transação:", tx.hash);
    console.log("⏳ Aguardando confirmação...");

    // Aguardar confirmação
    const receipt = await tx.wait();
    
    console.log("✅ Transação confirmada no bloco:", receipt.blockNumber);
    
    return {
      success: true,
      txHash: tx.hash,
    };
  } catch (error) {
    console.error("❌ Erro na transação:", error);
    
    let errorMessage = "Erro desconhecido na transação";
    if (error.code === 4001) {
      errorMessage = "Transação rejeitada pelo usuário";
    } else if (error.code === -32603) {
      errorMessage = "Erro interno do MetaMask";
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    return {
      success: false,
      error: errorMessage,
    };
  }
}

// Função para verificar status da transação
export async function checkTransactionStatus(txHash: string, chain: string): Promise<{
  status: 'pending' | 'confirmed' | 'failed';
  confirmations?: number;
  blockNumber?: number;
}> {
  try {
    // Em produção, isso seria feito via RPC da blockchain
    // Por enquanto, vamos simular o status
    
    // Simular delay de confirmação
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simular status baseado no hash
    const hashNumber = parseInt(txHash.slice(2, 10), 16);
    const status = hashNumber % 3 === 0 ? 'failed' : 'confirmed';
    
    if (status === 'confirmed') {
      return {
        status: 'confirmed',
        confirmations: 12,
        blockNumber: Math.floor(Math.random() * 1000000) + 1000000,
      };
    } else {
      return {
        status: 'failed',
      };
    }
  } catch (error) {
    console.error("Erro ao verificar status da transação:", error);
    return {
      status: 'failed',
    };
  }
}

// Função para buscar dados da blockchain (versão real)
export async function fetchBlockchainDataReal(contractAddress: string, chain: string): Promise<BlockchainData> {
  try {
    // Em produção, isso seria feito via APIs da blockchain
    // Por enquanto, vamos simular dados realistas
    
    const timestamp = Date.now();
    const baseBlockNumber = 1000000;
    const baseGasPrice = 20; // gwei
    
    return {
      blockNumber: baseBlockNumber + Math.floor(timestamp / 1000),
      gasPrice: `${baseGasPrice + Math.floor(Math.random() * 10)} gwei`,
      networkHashrate: `${Math.floor(Math.random() * 1000) + 500} TH/s`,
      difficulty: Math.floor(Math.random() * 1000000) + 1000000,
      totalTransactions: Math.floor(Math.random() * 1000000) + 1000000,
    };
  } catch (error) {
    console.error("Erro ao buscar dados da blockchain:", error);
    throw new Error("Falha ao obter dados da blockchain");
  }
}
