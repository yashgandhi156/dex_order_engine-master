import React, { useEffect, useState } from 'react';
import { Order, OrderStatus } from '../types';
import { backend } from '../services/mockBackend';
import { ExternalLink, Loader2, Check, X } from 'lucide-react';

export const OrderList: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const unsub = backend.subscribe((updatedOrders) => {
      setOrders(updatedOrders);
    });
    return unsub;
  }, []);

  const getStatusBadge = (status: OrderStatus) => {
    const base = "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 w-fit";
    switch(status) {
      case OrderStatus.PENDING: return <span className={`${base} bg-gray-700 text-gray-300`}>Pending</span>;
      case OrderStatus.ROUTING: return <span className={`${base} bg-neon-purple/20 text-neon-purple`}><Loader2 className="w-3 h-3 animate-spin" /> Routing</span>;
      case OrderStatus.BUILDING: return <span className={`${base} bg-neon-blue/20 text-neon-blue`}><Loader2 className="w-3 h-3 animate-spin" /> Building</span>;
      case OrderStatus.SUBMITTED: return <span className={`${base} bg-neon-yellow/20 text-neon-yellow`}><Loader2 className="w-3 h-3 animate-spin" /> Confirming</span>;
      case OrderStatus.CONFIRMED: return <span className={`${base} bg-neon-green/20 text-neon-green`}><Check className="w-3 h-3" /> Success</span>;
      case OrderStatus.FAILED: return <span className={`${base} bg-neon-red/20 text-neon-red`}><X className="w-3 h-3" /> Failed</span>;
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden flex flex-col h-[400px]">
      <div className="px-4 py-3 border-b border-gray-800 bg-gray-850/50">
        <h3 className="text-sm font-semibold text-gray-300">Active & Recent Orders</h3>
      </div>
      <div className="overflow-auto flex-1">
        <table className="w-full text-left text-sm text-gray-400">
          <thead className="text-xs text-gray-500 uppercase bg-gray-850 sticky top-0">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Pair</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Dex</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Tx</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-600 italic">
                  No orders yet. Initiate an order to see the engine in action.
                </td>
              </tr>
            )}
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-xs">{order.id}</td>
                <td className="px-4 py-3">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                    order.type === 'SNIPER' ? 'border-neon-red text-neon-red bg-neon-red/10' : 
                    order.type === 'LIMIT' ? 'border-neon-blue text-neon-blue bg-neon-blue/10' : 
                    'border-gray-600 text-gray-400'
                  }`}>
                    {order.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-300 font-bold">{order.token}-USDC</td>
                <td className="px-4 py-3">{order.amount.toLocaleString()}</td>
                <td className="px-4 py-3 font-mono text-xs text-cyan-400">{order.route?.dex || '-'}</td>
                <td className="px-4 py-3">{getStatusBadge(order.status)}</td>
                <td className="px-4 py-3 text-right">
                  {order.txHash ? (
                    <a href="#" className="text-neon-blue hover:text-white inline-flex items-center justify-end gap-1 text-xs">
                      {order.txHash.substring(0, 4)}...{order.txHash.substring(order.txHash.length-4)}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-gray-700 text-xs">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};