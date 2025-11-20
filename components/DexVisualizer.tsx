import React from 'react';
import { DexQuote } from '../types';
import { ArrowRight, Zap, Server, Database } from 'lucide-react';

interface DexVisualizerProps {
  isRouting: boolean;
  selectedRoute?: DexQuote;
}

export const DexVisualizer: React.FC<DexVisualizerProps> = ({ isRouting, selectedRoute }) => {
  return (
    <div className="relative p-6 bg-gray-900 border border-gray-800 rounded-lg overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <h3 className="relative z-10 text-sm font-semibold text-gray-400 mb-6 flex items-center gap-2">
        <Server className="w-4 h-4" />
        DEX SMART ROUTER
      </h3>

      <div className="relative z-10 flex items-center justify-between gap-4">
        
        {/* Source */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center relative">
            <div className={`absolute inset-0 rounded-full border-2 border-neon-blue opacity-0 ${isRouting ? 'animate-ping opacity-50' : ''}`}></div>
            <span className="font-bold text-gray-300">USDC</span>
          </div>
        </div>

        {/* Paths */}
        <div className="flex-1 flex flex-col gap-4 relative">
          
          {/* Raydium Path */}
          <div className={`relative flex items-center justify-between p-3 rounded border transition-all duration-300 ${
            selectedRoute?.dex === 'Raydium' 
              ? 'bg-neon-purple/10 border-neon-purple shadow-[0_0_15px_rgba(139,92,246,0.2)]' 
              : 'bg-gray-800/30 border-gray-700 opacity-60'
          }`}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-purple-500"></div>
              <span className="text-xs font-mono">Raydium</span>
            </div>
            {isRouting && <div className="h-1 w-12 bg-gray-700 rounded overflow-hidden"><div className="h-full bg-purple-500 animate-progress-indeterminate"></div></div>}
            {!isRouting && selectedRoute?.dex === 'Raydium' && (
               <span className="text-xs text-green-400 font-mono">${selectedRoute.price.toFixed(4)}</span>
            )}
          </div>

          {/* Meteora Path */}
          <div className={`relative flex items-center justify-between p-3 rounded border transition-all duration-300 ${
            selectedRoute?.dex === 'Meteora' 
              ? 'bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
              : 'bg-gray-800/30 border-gray-700 opacity-60'
          }`}>
             <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
              <span className="text-xs font-mono">Meteora</span>
            </div>
            {isRouting && <div className="h-1 w-12 bg-gray-700 rounded overflow-hidden"><div className="h-full bg-cyan-500 animate-progress-indeterminate"></div></div>}
            {!isRouting && selectedRoute?.dex === 'Meteora' && (
               <span className="text-xs text-green-400 font-mono">${selectedRoute.price.toFixed(4)}</span>
            )}
          </div>

        </div>

        {/* Destination */}
        <div className="flex flex-col items-center gap-2">
           <div className="w-12 h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center">
            <span className="font-bold text-gray-300">SOL</span>
          </div>
        </div>
      </div>
      
      {selectedRoute && !isRouting && (
        <div className="relative z-10 mt-4 p-2 bg-green-900/20 border border-green-900/50 rounded flex items-center justify-between text-xs text-green-400">
          <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Best Execution Found</span>
          <span className="font-mono">{selectedRoute.dex} • {selectedRoute.latencyMs}ms</span>
        </div>
      )}
    </div>
  );
};