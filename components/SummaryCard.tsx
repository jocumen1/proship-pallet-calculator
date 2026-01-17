
import React, { useState } from 'react';
import { ShipmentTotals, CalculationResult } from '../types';
import { Icons, ITEMS } from '../constants';

interface SummaryCardProps {
  totals: ShipmentTotals;
  results: Record<string, CalculationResult>;
  onReset: () => void;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ totals, results, onReset }) => {
  const [copied, setCopied] = useState(false);

  const generateEmailText = () => {
    const activeItems = ITEMS.filter(item => results[item.id]?.quantity > 0)
      .map(item => `- ${item.name}: ${results[item.id].quantity} units (${results[item.id].palletsNeeded} pallets)`);
    
    // Strictly operational text with no branding or metadata
    return `TOTAL WEIGHT: ${totals.totalWeight.toLocaleString()} lbs
TOTAL PALLETS: ${totals.totalPallets}
-----------------------------------------
ITEM BREAKDOWN:
${activeItems.length > 0 ? activeItems.join('\n') : 'No items selected'}
-----------------------------------------
Pallet Dim: 48" x 40" x 60"`;
  };

  const handleCopy = () => {
    const text = generateEmailText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden sticky top-24">
      <div className="bg-blue-600 px-6 py-4 flex justify-between items-center">
        <h2 className="text-white font-bold flex items-center gap-2">
          <Icons.Package />
          Shipment Summary
        </h2>
        <button 
          onClick={onReset}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold rounded-lg transition-colors border border-blue-500/30"
        >
          <Icons.RotateCcw />
          Reset
        </button>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
            <span className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Total Shipment Weight</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-slate-900 tabular-nums">
                {totals.totalWeight.toLocaleString()}
              </span>
              <span className="text-slate-500 font-bold">lbs</span>
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 flex flex-col items-center justify-center text-center">
            <span className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Total Pallets Needed</span>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-black text-blue-600 tabular-nums">
                {totals.totalPallets.toLocaleString()}
              </span>
              <span className="text-slate-500 font-bold">Pallets</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={handleCopy}
            disabled={totals.totalWeight === 0}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-black uppercase tracking-widest text-sm transition-all shadow-md ${
              totals.totalWeight === 0 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-none' 
                : copied 
                  ? 'bg-green-600 text-white border border-green-500 shadow-green-500/20' 
                  : 'bg-slate-900 text-white hover:bg-black border border-slate-800 shadow-slate-900/20 active:scale-95'
            }`}
          >
            {copied ? <Icons.Check /> : <Icons.Copy />}
            {copied ? 'Copied to Clipboard' : 'Copy for Email'}
          </button>
          
          <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-tighter">
            Instant copy for carrier quote requests
          </p>
        </div>

        <div className="pt-2">
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200">
            <div className="text-amber-600 mt-0.5">
              <Icons.Info />
            </div>
            <p className="text-xs text-amber-800 leading-tight">
              Values updated in real-time. Ensure your freight carrier supports the total weight before booking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
