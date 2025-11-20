import React, { useState, useEffect } from 'react';
import { backend } from './services/mockBackend';
import { OrderType, Order, OrderStatus } from './types';
import { Terminal } from './components/Terminal';
import { DexVisualizer } from './components/DexVisualizer';
import { OrderList } from './components/OrderList';
import { StatsPanel } from './components/StatsPanel';
import { InitializationModal } from './components/InitializationModal';
import { Play, Pause, RefreshCw, Plus } from 'lucide-react';

const App: React.FC = () => {
  const [initialized, setInitialized] = useState(false);
  const [selectedType, setSelectedType] = useState<OrderType>(OrderType.MARKET);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [amount, setAmount] = useState<string>('10.5');

  // Subscribe to backend to track the "Active" high-visibility order
  useEffect(() => {
    const unsub = backend.subscribe((orders) => {
      // Find the most recent processing order to visualize
      const processing = orders.find(o => 
        o.status !== OrderStatus.CONFIRMED && 
        o.status !== OrderStatus.FAILED
      );
      setActiveOrder(processing || null);
      setIsProcessing(!!processing);
    });
    return unsub;
  }, []);

  const handleInit = (type: OrderType) => {
    setSelectedType(type);
    setInitialized(true);
  };

  const handleSubmitOrder = async () => {
    if (isProcessing) return; // Prevent spam for visual clarity in demo
    
    const val = parseFloat(amount);
    if (!val || val <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    await backend.createOrder(selectedType, 'SOL', val);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 font-sans selection:bg-neon-blue/30">
      {!initialized && <InitializationModal onSelect={handleInit} />}

      {/* Top Navigation Bar */}
      <nav className="h-16 border-b border-gray-800 bg-gray-900/50 backdrop-blur flex items-center justify-between px-6 sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-gradient-to-br from-neon-blue to-neon-purple rounded-lg flex items-center justify-center font-bold text-white">
            D
          </div>
          <span className="font-bold tracking-tight text-white">DEX Engine <span className="text-gray-600 font-mono text-sm ml-2">v2.4.0</span></span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 rounded border border-gray-800">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            WS: CONNECTED
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 rounded border border-gray-800">
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
            REDIS: OK
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 rounded border border-gray-800">
             <div className="w-2 h-2 rounded-full bg-green-500"></div>
            POSTGRES: OK
          </div>
        </div>
      </nav>

      <main className="p-6 max-w-[1600px] mx-auto grid grid-cols-12 gap-6">
        
        {/* Left Column: Controls & Routing Visuals */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          <StatsPanel />
          
          {/* Main Action Area */}
          <div className="grid grid-cols-2 gap-6">
            {/* Control Card */}
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-white mb-4">Order Controls</h2>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-500 uppercase font-bold">Strategy</label>
                    <div className="mt-2 flex bg-gray-950 rounded-lg p-1 border border-gray-800">
                      {[OrderType.MARKET, OrderType.LIMIT, OrderType.SNIPER].map(t => (
                        <button
                          key={t}
                          onClick={() => setSelectedType(t)}
                          className={`flex-1 py-2 text-xs font-bold rounded transition-all ${selectedType === t ? 'bg-gray-800 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-gray-500 uppercase font-bold">Parameters</label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="bg-gray-950 border border-gray-800 p-2 rounded text-sm text-gray-400 font-mono flex items-center">SOL/USDC</div>
                      <input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="bg-gray-950 border border-gray-800 p-2 rounded text-sm text-white font-mono focus:outline-none focus:border-neon-blue transition-colors w-full"
                        placeholder="Amount"
                        min="0.1"
                        step="0.1"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmitOrder}
                disabled={isProcessing}
                className={`mt-8 w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                  isProcessing 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                    : 'bg-neon-blue hover:bg-blue-600 text-white shadow-lg shadow-blue-900/20'
                }`}
              >
                {isProcessing ? (
                  <><RefreshCw className="w-4 h-4 animate-spin" /> Processing Request...</>
                ) : (
                  <><Plus className="w-4 h-4" /> Inject Order</>
                )}
              </button>
            </div>

            {/* Router Visualization */}
            <DexVisualizer 
              isRouting={activeOrder?.status === OrderStatus.ROUTING}
              selectedRoute={activeOrder?.route}
            />
          </div>

          <OrderList />
        </div>

        {/* Right Column: Logs & Details */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 h-[calc(100vh-120px)]">
          <Terminal />
          
          {/* Status Stepper for Active Order */}
          {activeOrder ? (
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Active Job: {activeOrder.id}</h3>
              <div className="space-y-4">
                {[
                  { s: OrderStatus.PENDING, label: 'Queued (Redis)' },
                  { s: OrderStatus.ROUTING, label: 'Smart Routing' },
                  { s: OrderStatus.BUILDING, label: 'Tx Construction' },
                  { s: OrderStatus.SUBMITTED, label: 'Broadcasting' },
                  { s: OrderStatus.CONFIRMED, label: 'Finalized' }
                ].map((step, i) => {
                  const isActive = activeOrder.status === step.s;
                  const isPast = [
                    OrderStatus.PENDING,
                    OrderStatus.ROUTING,
                    OrderStatus.BUILDING,
                    OrderStatus.SUBMITTED,
                    OrderStatus.CONFIRMED
                  ].indexOf(activeOrder.status) > i;
                  
                  return (
                    <div key={step.s} className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] border ${
                        isActive ? 'border-neon-blue bg-neon-blue text-white animate-pulse' :
                        isPast ? 'border-neon-green bg-neon-green text-black' :
                        'border-gray-700 bg-gray-800 text-gray-500'
                      }`}>
                        {isPast ? '✓' : i + 1}
                      </div>
                      <span className={`text-xs font-mono ${isActive ? 'text-neon-blue font-bold' : isPast ? 'text-gray-400' : 'text-gray-600'}`}>
                        {step.label}
                      </span>
                      {isActive && step.s === OrderStatus.ROUTING && (
                        <span className="ml-auto text-[10px] text-neon-purple animate-pulse">Fetching Quotes...</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-4 flex items-center justify-center text-gray-600 text-xs h-32 border-dashed">
              No active job in worker pipeline
            </div>
          )}
        </div>

      </main>
    </div>
  );
};

export default App;