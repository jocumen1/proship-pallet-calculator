
import React from 'react';
import { ProductItem, CalculationResult } from '../types';

interface CalculatorTableProps {
  items: ProductItem[];
  results: Record<string, CalculationResult>;
  onQuantityChange: (itemId: string, value: string) => void;
}

const CalculatorTable: React.FC<CalculatorTableProps> = ({ items, results, onQuantityChange }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Item Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Qty</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Unit Wt.</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Fit/Pallet</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total Weight</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Pallets</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => {
              const res = results[item.id];
              const isMultiPallet = res.palletsNeeded > 1;
              const hasQuantity = res.quantity > 0;

              return (
                <tr 
                  key={item.id} 
                  className={`hover:bg-blue-50/30 transition-colors ${hasQuantity ? 'bg-blue-50/10' : ''}`}
                >
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-900">{item.name}</div>
                    <div className="text-xs text-slate-400 font-medium">Ref ID: P-{item.id.padStart(3, '0')}</div>
                  </td>
                  <td className="px-6 py-5 w-24">
                    <input
                      type="number"
                      min="0"
                      value={res.quantity === 0 ? '' : res.quantity}
                      placeholder="0"
                      onChange={(e) => onQuantityChange(item.id, e.target.value)}
                      className="w-full text-center py-2 px-1 border-2 border-slate-200 rounded-lg focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none font-bold text-slate-900 text-lg transition-all placeholder:text-slate-300"
                    />
                  </td>
                  <td className="px-6 py-5 text-right font-medium text-slate-600">
                    {item.unitWeight} <span className="text-[10px] text-slate-400">lbs</span>
                  </td>
                  <td className="px-6 py-5 text-right font-medium text-slate-600">
                    {item.fitPerPallet} <span className="text-[10px] text-slate-400">units</span>
                  </td>
                  <td className="px-6 py-5 text-right font-bold text-slate-900 tabular-nums">
                    {res.totalWeight.toLocaleString()} <span className="text-[10px] text-slate-400">lbs</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full font-black text-sm transition-all duration-300 ${
                      res.palletsNeeded === 0 
                        ? 'bg-slate-100 text-slate-400' 
                        : isMultiPallet 
                          ? 'bg-blue-600 text-white scale-110 shadow-lg shadow-blue-500/20' 
                          : 'bg-blue-100 text-blue-700'
                    }`}>
                      {res.palletsNeeded}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CalculatorTable;
