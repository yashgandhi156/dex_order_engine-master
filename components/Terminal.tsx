import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon, Activity, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { backend } from '../services/mockBackend';
import { LogEntry } from '../types';

export const Terminal: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = backend.subscribeLogs((log) => {
      setLogs(prev => [...prev.slice(-50), log]); // Keep last 50
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getIcon = (level: LogEntry['level']) => {
    switch (level) {
      case 'error': return <XCircle className="w-3 h-3 text-neon-red" />;
      case 'warn': return <AlertCircle className="w-3 h-3 text-neon-yellow" />;
      case 'success': return <CheckCircle className="w-3 h-3 text-neon-green" />;
      default: return <Activity className="w-3 h-3 text-gray-400" />;
    }
  };

  const getColor = (level: LogEntry['level']) => {
    switch (level) {
      case 'error': return 'text-neon-red';
      case 'warn': return 'text-neon-yellow';
      case 'success': return 'text-neon-green';
      default: return 'text-gray-300';
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 border border-gray-800 rounded-lg overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 bg-gray-850 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-mono font-semibold text-gray-300">SYSTEM_LOGS</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-gray-700"></div>
          <div className="w-2 h-2 rounded-full bg-gray-700"></div>
          <div className="w-2 h-2 rounded-full bg-gray-700"></div>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto font-mono text-xs space-y-1.5"
      >
        {logs.length === 0 && (
          <div className="text-gray-600 italic opacity-50">Waiting for system events...</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex items-start gap-3 hover:bg-gray-800/30 p-0.5 rounded transition-colors">
            <span className="text-gray-500 whitespace-nowrap">
              {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}.{Math.floor(log.timestamp % 1000).toString().padStart(3, '0')}
            </span>
            <span className={`font-bold w-16 ${
              log.source === 'API' ? 'text-neon-blue' :
              log.source === 'QUEUE' ? 'text-neon-purple' :
              log.source === 'CHAIN' ? 'text-neon-yellow' :
              log.source === 'ROUTER' ? 'text-cyan-400' :
              'text-gray-400'
            }`}>
              [{log.source}]
            </span>
            <span className={`flex-1 break-all flex items-center gap-2 ${getColor(log.level)}`}>
              {getIcon(log.level)}
              {log.message}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};