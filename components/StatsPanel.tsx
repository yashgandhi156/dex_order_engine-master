import React from 'react';
import { Activity, Cpu, Layers, Clock } from 'lucide-react';

export const StatsPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      <div className="bg-gray-900 border border-gray-800 p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-mono">ENGINE STATUS</span>
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></div>
        </div>
        <div className="flex items-center gap-2 text-white">
          <Activity className="w-5 h-5 text-neon-blue" />
          <span className="text-lg font-bold">ONLINE</span>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-mono">ACTIVE WORKERS</span>
          <Layers className="w-3 h-3 text-gray-600" />
        </div>
        <div className="flex items-center gap-2 text-white">
          <Cpu className="w-5 h-5 text-neon-purple" />
          <span className="text-lg font-bold">4 / 8</span>
        </div>
      </div>

       <div className="bg-gray-900 border border-gray-800 p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-mono">AVG LATENCY</span>
          <Clock className="w-3 h-3 text-gray-600" />
        </div>
        <div className="flex items-center gap-2 text-white">
          <span className="text-lg font-bold text-neon-yellow">142ms</span>
        </div>
      </div>
      
      <div className="bg-gray-900 border border-gray-800 p-4 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 font-mono">TOTAL VOLUME (24H)</span>
        </div>
         <div className="flex items-center gap-2 text-white">
          <span className="text-lg font-bold text-green-400">$2.4M</span>
        </div>
      </div>
    </div>
  );
};