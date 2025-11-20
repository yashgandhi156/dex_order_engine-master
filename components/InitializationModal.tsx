import React from 'react';
import { OrderType } from '../types';
import { Rocket, Target, ShoppingCart } from 'lucide-react';

interface InitializationModalProps {
  onSelect: (type: OrderType) => void;
}

export const InitializationModal: React.FC<InitializationModalProps> = ({ onSelect }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/90 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden animate-fade-in-up">
        <div className="p-8 border-b border-gray-800 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">DEX Execution Engine</h1>
          <p className="text-gray-400">Select the primary trading strategy to initialize the backend simulation.</p>
        </div>
        
        <div className="p-8 grid grid-cols-3 gap-4">
          <button 
            onClick={() => onSelect(OrderType.MARKET)}
            className="group relative p-6 border border-gray-700 rounded-xl bg-gray-800/50 hover:bg-gray-800 hover:border-neon-blue transition-all flex flex-col items-center gap-4 text-center"
          >
            <div className="p-4 rounded-full bg-gray-700/50 group-hover:bg-neon-blue/20 text-gray-300 group-hover:text-neon-blue transition-colors">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">MARKET</h3>
              <p className="text-xs text-gray-400">Instant execution at best available price via Smart Router.</p>
            </div>
          </button>

          <button 
             onClick={() => onSelect(OrderType.LIMIT)}
             className="group relative p-6 border border-gray-700 rounded-xl bg-gray-800/50 hover:bg-gray-800 hover:border-neon-purple transition-all flex flex-col items-center gap-4 text-center"
          >
             <div className="p-4 rounded-full bg-gray-700/50 group-hover:bg-neon-purple/20 text-gray-300 group-hover:text-neon-purple transition-colors">
              <Target className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">LIMIT</h3>
              <p className="text-xs text-gray-400">Execute only when price target is met. Requires order book monitoring.</p>
            </div>
          </button>

           <button 
             onClick={() => onSelect(OrderType.SNIPER)}
             className="group relative p-6 border border-gray-700 rounded-xl bg-gray-800/50 hover:bg-gray-800 hover:border-neon-red transition-all flex flex-col items-center gap-4 text-center"
          >
             <div className="p-4 rounded-full bg-gray-700/50 group-hover:bg-neon-red/20 text-gray-300 group-hover:text-neon-red transition-colors">
              <Rocket className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">SNIPER</h3>
              <p className="text-xs text-gray-400">Mempool monitoring for liquidity injection. High-speed execution.</p>
            </div>
          </button>
        </div>

        <div className="p-4 bg-gray-850 text-center text-xs text-gray-500 border-t border-gray-800 font-mono">
          System v2.4.0 • Fastify • Redis • BullMQ • Postgres
        </div>
      </div>
    </div>
  );
};