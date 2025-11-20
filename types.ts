export enum OrderType {
  MARKET = 'MARKET',
  LIMIT = 'LIMIT',
  SNIPER = 'SNIPER'
}

export enum OrderStatus {
  PENDING = 'pending',
  ROUTING = 'routing',
  BUILDING = 'building',
  SUBMITTED = 'submitted',
  CONFIRMED = 'confirmed',
  FAILED = 'failed'
}

export interface DexQuote {
  dex: 'Raydium' | 'Meteora';
  price: number;
  impact: number;
  latencyMs: number;
}

export interface Order {
  id: string;
  type: OrderType;
  token: string;
  amount: number;
  status: OrderStatus;
  createdAt: number;
  updatedAt: number;
  logs: string[];
  route?: DexQuote;
  txHash?: string;
}

export interface SystemMetric {
  timestamp: number;
  queueDepth: number;
  activeWorkers: number;
  latency: number;
}

export interface LogEntry {
  id: string;
  timestamp: number;
  source: 'API' | 'QUEUE' | 'WORKER' | 'ROUTER' | 'CHAIN';
  message: string;
  level: 'info' | 'warn' | 'error' | 'success';
}