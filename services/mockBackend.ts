import { Order, OrderStatus, OrderType, DexQuote, LogEntry } from '../types';

// Simulation constants
const ROUTING_DELAY = 1500;
const BUILDING_DELAY = 800;
const CONFIRMATION_DELAY = 2000;

class MockBackendService {
  private orders: Order[] = [];
  private listeners: ((orders: Order[]) => void)[] = [];
  private logListeners: ((log: LogEntry) => void)[] = [];
  private activeOrderIds: Set<string> = new Set();

  constructor() {
    // Start simulated background cron
    setInterval(() => this.processQueue(), 1000);
  }

  private emitOrders() {
    this.listeners.forEach(l => l([...this.orders]));
  }

  private emitLog(source: LogEntry['source'], message: string, level: LogEntry['level'] = 'info') {
    const log: LogEntry = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      source,
      message,
      level
    };
    this.logListeners.forEach(l => l(log));
  }

  public subscribe(callback: (orders: Order[]) => void) {
    this.listeners.push(callback);
    callback([...this.orders]);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  public subscribeLogs(callback: (log: LogEntry) => void) {
    this.logListeners.push(callback);
    return () => {
      this.logListeners = this.logListeners.filter(l => l !== callback);
    };
  }

  public async createOrder(type: OrderType, token: string, amount: number) {
    const id = Math.random().toString(36).substr(2, 9).toUpperCase();
    const newOrder: Order = {
      id,
      type,
      token,
      amount,
      status: OrderStatus.PENDING,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      logs: [`Order received via WebSocket`],
    };

    this.orders.unshift(newOrder);
    this.activeOrderIds.add(id);
    
    this.emitLog('API', `Received ${type} order request for ${amount} ${token} (ID: ${id})`, 'info');
    this.emitOrders();
    this.emitLog('QUEUE', `Job added to BullMQ: order-processing-queue (ID: ${id})`, 'info');

    return newOrder;
  }

  private async processQueue() {
    // Simple worker simulation loop
    // Find pending orders and move them through the state machine
    
    for (const order of this.orders) {
      if (!this.activeOrderIds.has(order.id)) continue;

      // State Machine
      switch (order.status) {
        case OrderStatus.PENDING:
          // Move to Routing
          this.updateOrderStatus(order.id, OrderStatus.ROUTING);
          this.emitLog('WORKER', `Processing job ${order.id}. Fetching quotes...`, 'info');
          this.simulateRouting(order.id);
          break;
          
        case OrderStatus.ROUTING:
          // Handled by simulateRouting async flow
          break;

        case OrderStatus.BUILDING:
          // Handled by simulateBuilding async flow
          break;

        case OrderStatus.SUBMITTED:
          // Handled by simulateConfirmation async flow
          break;
      }
    }
  }

  private updateOrderStatus(id: string, status: OrderStatus, extraData: Partial<Order> = {}) {
    const orderIndex = this.orders.findIndex(o => o.id === id);
    if (orderIndex === -1) return;

    this.orders[orderIndex] = {
      ...this.orders[orderIndex],
      status,
      updatedAt: Date.now(),
      ...extraData
    };
    this.emitOrders();
  }

  private async simulateRouting(orderId: string) {
    await new Promise(resolve => setTimeout(resolve, ROUTING_DELAY));
    
    const order = this.orders.find(o => o.id === orderId);
    if (!order) return;

    // Simulate DEX quotes
    const raydiumPrice = 1.45 + (Math.random() * 0.05);
    const meteoraPrice = 1.45 + (Math.random() * 0.05);
    
    // Logic: Pick best price (lowest if buy, highest if sell - assuming buy for demo)
    // Let's assume we are buying, so we want lowest price? Or amount out? 
    // Let's simplify: We want the "best execution".
    
    const bestDex = raydiumPrice < meteoraPrice ? 'Raydium' : 'Meteora';
    const bestPrice = Math.min(raydiumPrice, meteoraPrice);
    
    const route: DexQuote = {
      dex: bestDex,
      price: bestPrice,
      impact: Math.random() * 0.5,
      latencyMs: Math.floor(Math.random() * 150) + 20
    };

    this.emitLog('ROUTER', `Quotes fetched: Raydium($${raydiumPrice.toFixed(4)}) vs Meteora($${meteoraPrice.toFixed(4)})`, 'info');
    this.emitLog('ROUTER', `Selected route: ${bestDex} @ $${bestPrice.toFixed(4)}`, 'success');

    this.updateOrderStatus(orderId, OrderStatus.BUILDING, { route });
    this.simulateBuilding(orderId);
  }

  private async simulateBuilding(orderId: string) {
    this.emitLog('WORKER', `Building transaction for ${orderId}...`, 'info');
    await new Promise(resolve => setTimeout(resolve, BUILDING_DELAY));
    
    const txHash = '0x' + Array(64).fill(0).map(() => Math.floor(Math.random() * 16).toString(16)).join('');
    
    this.emitLog('WORKER', `Transaction signed. Hash: ${txHash.substring(0, 10)}...`, 'info');
    this.updateOrderStatus(orderId, OrderStatus.SUBMITTED, { txHash });
    this.simulateConfirmation(orderId);
  }

  private async simulateConfirmation(orderId: string) {
    this.emitLog('CHAIN', `Broadcasting transaction ${orderId} to Solana cluster...`, 'warn');
    await new Promise(resolve => setTimeout(resolve, CONFIRMATION_DELAY));

    // 10% failure chance
    if (Math.random() > 0.9) {
      this.updateOrderStatus(orderId, OrderStatus.FAILED);
      this.activeOrderIds.delete(orderId);
      this.emitLog('CHAIN', `Transaction ${orderId} failed: Slippage tolerance exceeded`, 'error');
    } else {
      this.updateOrderStatus(orderId, OrderStatus.CONFIRMED);
      this.activeOrderIds.delete(orderId);
      this.emitLog('CHAIN', `Transaction ${orderId} confirmed in block 2384921`, 'success');
    }
  }
}

export const backend = new MockBackendService();