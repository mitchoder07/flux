export type AssetId = "ETH" | "BTC" | "USDT" | "USDC" | "SOL" | "MATIC" | "NGN";
export type CoinId = AssetId | "BNB";

export interface AssetMeta {
  id: AssetId;
  name: string;
  ticker: string;
  price: number;
  change: number;
  decimals: number;
}

export const NGN_RATE = 1532;

export const ASSETS: Record<AssetId, AssetMeta> = {
  ETH: { id: "ETH", name: "Ethereum", ticker: "ETH", price: 3842.17, change: 3.2, decimals: 4 },
  BTC: { id: "BTC", name: "Bitcoin", ticker: "BTC", price: 97418.55, change: -1.2, decimals: 4 },
  USDT: { id: "USDT", name: "Tether USD", ticker: "USDT", price: 1.0, change: 0.01, decimals: 2 },
  USDC: { id: "USDC", name: "USD Coin", ticker: "USDC", price: 0.9999, change: 0.0, decimals: 2 },
  SOL: { id: "SOL", name: "Solana", ticker: "SOL", price: 214.3, change: 12.4, decimals: 3 },
  MATIC: { id: "MATIC", name: "Polygon", ticker: "MATIC", price: 0.58, change: -2.3, decimals: 2 },
  NGN: { id: "NGN", name: "Nigerian Naira", ticker: "NGN", price: 1 / NGN_RATE, change: 0.1, decimals: 2 },
};

export const ASSET_ORDER: AssetId[] = ["USDT", "USDC", "ETH", "BTC", "SOL", "MATIC", "NGN"];

export const INITIAL_BALANCES: Record<AssetId, number> = {
  ETH: 2.4837,
  BTC: 0.0842,
  USDT: 1250.0,
  USDC: 340.5,
  SOL: 12.406,
  MATIC: 850,
  NGN: 145000,
};

export interface Coin {
  id: CoinId;
  name: string;
  ticker: string;
  price: number;
  change: number;
  spark: number[];
}

function sparkFor(trend: number, points: number, seed: number): number[] {
  const out: number[] = [];
  let v = 50;
  for (let i = 0; i < points; i += 1) {
    const wobble = Math.sin(seed * 7.3 + i * 2.1) * 6 + Math.cos(seed * 3.1 + i * 1.7) * 4;
    v += trend + wobble * 0.5;
    out.push(Math.max(8, Math.min(92, v)));
  }
  return out;
}

export const COINS: Coin[] = [
  { id: "BTC", name: "Bitcoin", ticker: "BTC", price: 97418.55, change: -1.2, spark: sparkFor(-0.5, 14, 1) },
  { id: "ETH", name: "Ethereum", ticker: "ETH", price: 3842.17, change: 3.2, spark: sparkFor(1.4, 14, 2) },
  { id: "SOL", name: "Solana", ticker: "SOL", price: 214.3, change: 12.4, spark: sparkFor(2.2, 14, 3) },
  { id: "BNB", name: "BNB", ticker: "BNB", price: 612.4, change: 5.1, spark: sparkFor(1.7, 14, 4) },
  { id: "USDT", name: "Tether USD", ticker: "USDT", price: 1.0, change: 0.01, spark: sparkFor(0.04, 14, 5) },
  { id: "USDC", name: "USD Coin", ticker: "USDC", price: 0.9999, change: 0.0, spark: sparkFor(0.02, 14, 6) },
  { id: "MATIC", name: "Polygon", ticker: "MATIC", price: 0.58, change: -2.3, spark: sparkFor(-0.9, 14, 7) },
];

export const PORTFOLIO_SPARK = sparkFor(1.1, 16, 11);

export type TxType = "send" | "receive" | "swap" | "buy";
export type TxStatus = "Completed" | "Pending" | "Failed";

export interface Tx {
  id: string;
  type: TxType;
  asset: AssetId;
  title: string;
  subtitle: string;
  signedAmount: string;
  valueUsd: number;
  status: TxStatus;
  dateLabel: string;
  time: string;
  counterparty: string;
  network: string;
  fee: string;
  hash: string;
  confirmations: { current: number; required: number };
}

export const TRANSACTIONS: Tx[] = [
  {
    id: "tx01",
    type: "receive",
    asset: "USDT",
    title: "Received USDT",
    subtitle: "From 0x31A2...9fC4",
    signedAmount: "+50.00 USDT",
    valueUsd: 50.0,
    status: "Completed",
    dateLabel: "TODAY, DEC 11",
    time: "2:14 PM",
    counterparty: "0x31A2b852D4B0C7C38B9A24d31f4E5a7C8e229fC4",
    network: "Ethereum (ERC-20)",
    fee: "$0.00",
    hash: "0x9f3e8a1d5b7c4e0f2a8d6c1b9e4f7a0c3d5e8b1f4a7c9e2d5b8f0a3c6e9d1a4",
    confirmations: { current: 64, required: 12 },
  },
  {
    id: "tx02",
    type: "send",
    asset: "ETH",
    title: "Sent Ethereum",
    subtitle: "To 0x8Fa3...c91D",
    signedAmount: "-0.1500 ETH",
    valueUsd: 426.77,
    status: "Completed",
    dateLabel: "TODAY, DEC 11",
    time: "11:02 AM",
    counterparty: "0x8Fa310f4B0a3D5c2F9A5f7B49a17e1e329c33c91D",
    network: "Ethereum (ERC-20)",
    fee: "0.000645 ETH ($1.84)",
    hash: "0x7a1c4e8b2f5d0a9c3e6f1b8d4a2c7e9f0b3d6a1c4e8f2b5d0a7c3e1f4b8d2a6",
    confirmations: { current: 24, required: 12 },
  },
  {
    id: "tx03",
    type: "swap",
    asset: "ETH",
    title: "Swapped USDT",
    subtitle: "USDT to ETH",
    signedAmount: "+0.0878 ETH",
    valueUsd: 249.8,
    status: "Completed",
    dateLabel: "TODAY, DEC 11",
    time: "9:47 AM",
    counterparty: "Flux Swap",
    network: "Ethereum (ERC-20)",
    fee: "$0.25",
    hash: "0x4e8f2b5d0a7c3e1f9b8d2a6c4e1f7a0c3d5e8b1f4a9c2e6d0b8f3a1c5e7d9b2f",
    confirmations: { current: 31, required: 12 },
  },
  {
    id: "tx04",
    type: "buy",
    asset: "BTC",
    title: "Bought Bitcoin",
    subtitle: "Bank Transfer",
    signedAmount: "+0.0050 BTC",
    valueUsd: 487.09,
    status: "Pending",
    dateLabel: "YESTERDAY, DEC 10",
    time: "6:12 PM",
    counterparty: "Bank Transfer",
    network: "Bitcoin",
    fee: "₦250.00",
    hash: "0x1f4a7c9e2d5b8f0a3c6e9d1a4f7c0b3e6d9a1c4e8f2b5d0a7c3e6f1b8d4a2c9e",
    confirmations: { current: 2, required: 3 },
  },
  {
    id: "tx05",
    type: "receive",
    asset: "NGN",
    title: "Received Naira",
    subtitle: "P2P from Chinedu O.",
    signedAmount: "+50,000.00 NGN",
    valueUsd: 32.64,
    status: "Completed",
    dateLabel: "YESTERDAY, DEC 10",
    time: "3:38 PM",
    counterparty: "Chinedu Obi",
    network: "Flux P2P",
    fee: "₦0.00",
    hash: "0xb8f3a1c5e7d9b2f4a7c9e2d5b8f0a3c6e9d1a4f7c0b3e6d9a1c4e8f2b5d0a7",
    confirmations: { current: 1, required: 1 },
  },
  {
    id: "tx06",
    type: "send",
    asset: "USDT",
    title: "Sent USDT",
    subtitle: "To 0x4bE2...77Aa",
    signedAmount: "-120.00 USDT",
    valueUsd: 120.0,
    status: "Failed",
    dateLabel: "YESTERDAY, DEC 10",
    time: "1:15 PM",
    counterparty: "0x4bE2f79a8Cd6553DcB7C6b2fF6Aa4b12C36b77Aa",
    network: "Ethereum (ERC-20)",
    fee: "$1.84",
    hash: "0xd5b8f0a3c6e9d1a4f7c0b3e6d9a1c4e8f2b5d0a7c3e1f4b8d2a6c4e9f1b7d3a",
    confirmations: { current: 0, required: 12 },
  },
  {
    id: "tx07",
    type: "receive",
    asset: "SOL",
    title: "Received Solana",
    subtitle: "From 9WzDX...AWWM",
    signedAmount: "+2.500 SOL",
    valueUsd: 535.75,
    status: "Completed",
    dateLabel: "DEC 9",
    time: "8:22 PM",
    counterparty: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM",
    network: "Solana",
    fee: "$0.00",
    hash: "0x3c6e9d1a4f7c0b3e6d9a1c4e8f2b5d0a7c3e6f1b8d4a2c9e1f4a7c9e2d5b",
    confirmations: { current: 88, required: 32 },
  },
  {
    id: "tx08",
    type: "swap",
    asset: "USDC",
    title: "Swapped ETH",
    subtitle: "ETH to USDC",
    signedAmount: "+1,180.40 USDC",
    valueUsd: 1180.28,
    status: "Completed",
    dateLabel: "DEC 9",
    time: "4:05 PM",
    counterparty: "Flux Swap",
    network: "Ethereum (ERC-20)",
    fee: "$1.18",
    hash: "0x9e1f4a7c9e2d5b8f3a1c5e7d9b2f4a7c9e2d5b8f0a3c6e9d1a4f7c0b3e6d9",
    confirmations: { current: 40, required: 12 },
  },
  {
    id: "tx09",
    type: "buy",
    asset: "USDT",
    title: "Bought USDT",
    subtitle: "Card",
    signedAmount: "+300.00 USDT",
    valueUsd: 300.0,
    status: "Completed",
    dateLabel: "DEC 9",
    time: "10:41 AM",
    counterparty: "Visa ending 4242",
    network: "Flux Buy",
    fee: "₦1,140.00",
    hash: "0x2b5d0a7c3e6f1b8d4a2c9e1f7b8d2a6c4e9f0b3d6a1c4e8f2b5d0a7c3e1f9",
    confirmations: { current: 1, required: 1 },
  },
  {
    id: "tx10",
    type: "send",
    asset: "NGN",
    title: "Sent Naira",
    subtitle: "To Adaeze Okafor",
    signedAmount: "-80,000.00 NGN",
    valueUsd: 52.22,
    status: "Completed",
    dateLabel: "DEC 8",
    time: "7:58 PM",
    counterparty: "Adaeze Okafor",
    network: "Flux P2P",
    fee: "₦0.00",
    hash: "0xa7c3e1f4b8d2a6c4e9f1b7d3a5c8e2f6b0d9a1c4e8f2b5d0a7c3e6f1b8d4a2",
    confirmations: { current: 1, required: 1 },
  },
  {
    id: "tx11",
    type: "receive",
    asset: "MATIC",
    title: "Received Polygon",
    subtitle: "From 0x9C4F...61DE",
    signedAmount: "+320.00 MATIC",
    valueUsd: 185.6,
    status: "Completed",
    dateLabel: "DEC 8",
    time: "1:12 PM",
    counterparty: "0x9C4F31bA2b17a9D6E0f82Bd5Cc8e0B93F2Aa61DE",
    network: "Polygon",
    fee: "$0.02",
    hash: "0x6e9d1a4f7c0b3e5d8a2c9e1f4b8d0a7c3e6f1b8d4a2c9e5d0b8f3a1c5e7d",
    confirmations: { current: 120, required: 10 },
  },
  {
    id: "tx12",
    type: "swap",
    asset: "USDT",
    title: "Swapped MATIC",
    subtitle: "MATIC to USDT",
    signedAmount: "+145.00 USDT",
    valueUsd: 145.0,
    status: "Completed",
    dateLabel: "DEC 8",
    time: "9:26 AM",
    counterparty: "Flux Swap",
    network: "Polygon",
    fee: "$0.12",
    hash: "0x4f7c0b3e6d9a1c4e8f2b5d0a7c3e6f1b8d4a2c9e1f4b7d3a5c8e2f6b0d9",
    confirmations: { current: 55, required: 10 },
  },
  {
    id: "tx13",
    type: "send",
    asset: "BTC",
    title: "Sent Bitcoin",
    subtitle: "To bc1q...x7f2",
    signedAmount: "-0.0100 BTC",
    valueUsd: 974.19,
    status: "Completed",
    dateLabel: "DEC 7",
    time: "5:44 PM",
    counterparty: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    network: "Bitcoin",
    fee: "$1.20",
    hash: "0x8f2b5d0a7c3e6f1b8d4a2c9e1f4b7d0a9c2e5d8f0b3a6c1e4f7b8d2a5c0",
    confirmations: { current: 210, required: 3 },
  },
  {
    id: "tx14",
    type: "receive",
    asset: "ETH",
    title: "Received Ethereum",
    subtitle: "From 0x31A2...9fC4",
    signedAmount: "+0.3200 ETH",
    valueUsd: 909.51,
    status: "Completed",
    dateLabel: "DEC 7",
    time: "12:09 PM",
    counterparty: "0x31A2b852D4B0C7C38B9A24d31f4E5a7C8e229fC4",
    network: "Ethereum (ERC-20)",
    fee: "$0.00",
    hash: "0x1b8d4a2c9e5d0b8f3a1c5e7d9b2f4a7c3e6f0d9a1c4e8f2b5d0a7c3e1f4",
    confirmations: { current: 90, required: 12 },
  },
  {
    id: "tx15",
    type: "buy",
    asset: "USDC",
    title: "Bought USD Coin",
    subtitle: "Bank Transfer",
    signedAmount: "+250.00 USDC",
    valueUsd: 249.98,
    status: "Completed",
    dateLabel: "DEC 7",
    time: "9:02 AM",
    counterparty: "Bank Transfer",
    network: "Flux Buy",
    fee: "₦191.50",
    hash: "0x5d0b8f3a1c6e9d1a4f7c0b3e6d9a1c4e8f2b5d0a7c3e1f9b8d2a6c4e0f3a",
    confirmations: { current: 1, required: 1 },
  },
  {
    id: "tx16",
    type: "send",
    asset: "USDC",
    title: "Sent USD Coin",
    subtitle: "To 0x4bE2...77Aa",
    signedAmount: "-95.00 USDC",
    valueUsd: 94.99,
    status: "Completed",
    dateLabel: "DEC 6",
    time: "6:37 PM",
    counterparty: "0x4bE2f79a8Cd6553DcB7C6b2fF6Aa4b12C36b77Aa",
    network: "Ethereum (ERC-20)",
    fee: "$1.84",
    hash: "0xc3e6f1b8d4a2c9e5d0b8f3a1c5e7d9b2f4a7c0e9d1a6f4b8c2e5d0a3b7f1",
    confirmations: { current: 44, required: 12 },
  },
  {
    id: "tx17",
    type: "swap",
    asset: "SOL",
    title: "Swapped USDT",
    subtitle: "USDT to SOL",
    signedAmount: "+4.610 SOL",
    valueUsd: 988.28,
    status: "Completed",
    dateLabel: "DEC 6",
    time: "2:53 PM",
    counterparty: "Flux Swap",
    network: "Solana",
    fee: "$0.98",
    hash: "0x7c0b3e6d9a1c4e8f2b5d0a7c3e1f4b8d2a6c4e9f0b3d6a1c5e7d9b2f4a8",
    confirmations: { current: 64, required: 32 },
  },
  {
    id: "tx18",
    type: "receive",
    asset: "USDT",
    title: "Received USDT",
    subtitle: "From Coinbase",
    signedAmount: "+400.00 USDT",
    valueUsd: 400.0,
    status: "Completed",
    dateLabel: "DEC 6",
    time: "8:15 AM",
    counterparty: "Coinbase",
    network: "Ethereum (ERC-20)",
    fee: "$0.00",
    hash: "0xe9f1b7d3a5c8e2f6b0d9a1c4e8f2b5d0a7c3e6f1b8d4a2c9e1f4b8d0a6c3",
    confirmations: { current: 150, required: 12 },
  },
];

export type NotifType = "receive" | "send" | "swap" | "price" | "security" | "kyc";

export interface Notif {
  id: string;
  type: NotifType;
  title: string;
  description: string;
  time: string;
  group: string;
  read: boolean;
}

export const NOTIFICATIONS: Notif[] = [
  {
    id: "n1",
    type: "receive",
    title: "USDT received",
    description: "50.00 USDT from 0x31A2b8...229fC4",
    time: "2:14 PM",
    group: "TODAY",
    read: false,
  },
  {
    id: "n2",
    type: "send",
    title: "Ethereum sent",
    description: "0.1500 ETH to 0x8Fa310...33c91D",
    time: "11:02 AM",
    group: "TODAY",
    read: false,
  },
  {
    id: "n3",
    type: "price",
    title: "ETH price alert",
    description: "ETH is up 3.2% in 24h, now $3,842.17",
    time: "8:05 AM",
    group: "TODAY",
    read: false,
  },
  {
    id: "n4",
    type: "security",
    title: "New login detected",
    description: "MacBook Pro, Chrome, Lagos, NG",
    time: "4:45 PM",
    group: "YESTERDAY, DEC 10",
    read: true,
  },
  {
    id: "n5",
    type: "kyc",
    title: "Identity verified",
    description: "Level 2 approved. Higher limits unlocked.",
    time: "2:30 PM",
    group: "YESTERDAY, DEC 10",
    read: true,
  },
  {
    id: "n6",
    type: "swap",
    title: "Swap completed",
    description: "250.00 USDT swapped for 0.0878 ETH",
    time: "9:47 AM",
    group: "YESTERDAY, DEC 10",
    read: true,
  },
];

export interface NetworkInfo {
  id: string;
  name: string;
  address: string;
  feeUsd: number;
  eta: string;
}

export const NETWORKS: NetworkInfo[] = [
  { id: "eth", name: "Ethereum (ERC-20)", address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEeb", feeUsd: 1.84, eta: "Arrives in about 2 min" },
  { id: "bsc", name: "BSC (BEP-20)", address: "0x4bE2f79a8Cd6553DcB7C6b2fF6Aa4b12C36b77Aa", feeUsd: 0.3, eta: "Arrives in about 1 min" },
  { id: "tron", name: "Tron (TRC-20)", address: "TQ5nrRz8K2wTp3LhV9QmYbAe9LxPe2fA7d", feeUsd: 1.0, eta: "Arrives in about 1 min" },
  { id: "sol", name: "Solana", address: "9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM", feeUsd: 0.01, eta: "Arrives in seconds" },
  { id: "polygon", name: "Polygon", address: "0x9C4F31bA2b17a9D6E0f82Bd5Cc8e0B93F2Aa61DE", feeUsd: 0.02, eta: "Arrives in about 30 sec" },
];

export const EVM_NETWORKS = ["eth", "bsc", "polygon"];

export const COUNTRIES = ["Nigeria", "Ghana", "Kenya", "South Africa", "United Kingdom", "United States"];
export const DOC_TYPES = ["National ID", "International Passport", "Driver's License"];

export interface StakeOffer {
  asset: AssetId;
  apy: number;
  min: number;
  term: string;
}

export const STAKE_OFFERS: StakeOffer[] = [
  { asset: "USDT", apy: 9.1, min: 10, term: "Flexible, withdraw anytime" },
  { asset: "SOL", apy: 5.8, min: 0.1, term: "Flexible, rewards weekly" },
  { asset: "ETH", apy: 3.2, min: 0.01, term: "Flexible, rewards weekly" },
];

export const FAQS = [
  {
    q: "How long do deposits take?",
    a: "Naira bank transfers usually arrive in under a minute. Crypto deposits confirm as fast as the chosen network allows, from seconds on Solana to a few minutes on Ethereum.",
  },
  {
    q: "What happens if I send on the wrong network?",
    a: "The receive screen locks the network before showing your address and shows the exact asset and network to use. Flux support can attempt recovery for a few EVM networks, but always double check the network label before sending.",
  },
  {
    q: "How are swap rates locked?",
    a: "Rates are locked for 30 seconds when you open the confirm sheet. If the rate moves beyond your slippage tolerance, the swap stops and nothing leaves your balance.",
  },
  {
    q: "Is my identity data safe?",
    a: "KYC details are encrypted at rest and used only for verification. Flux never shares them with third parties, and you can request deletion from Settings, Account.",
  },
];
