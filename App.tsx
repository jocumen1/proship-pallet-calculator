
import React, { useState, useMemo, useCallback } from 'react';
import { ITEMS } from './constants';
import { CalculationResult, ShipmentTotals } from './types';
import Header from './components/Header';
import SummaryCard from './components/SummaryCard';
import CalculatorTable from './components/CalculatorTable';
import Instructions from './components/Instructions';

function App() {
  const [quantities, setQuantities] = useState<Record<string, number>>(
    ITEMS.reduce<Record<string, number>>((acc, item) => ({ ...acc, [item.id]: 0 }), {})
  );

  const results = useMemo(() => {
    const res: Record<string, CalculationResult> = {};
    ITEMS.forEach((item) => {
      const qty = quantities[item.id] || 0;
      res[item.id] = {
        itemId: item.id,
        quantity: qty,
        totalWeight: qty * item.unitWeight,
        palletsNeeded: qty === 0 ? 0 : Math.ceil(qty / item.fitPerPallet),
      };
    });
    return res;
  }, [quantities]);

  const totals = useMemo((): ShipmentTotals => {
    return Object.values(results).reduce<ShipmentTotals>(
      (acc: ShipmentTotals, curr: CalculationResult) => ({
        totalWeight: acc.totalWeight + curr.totalWeight,
        totalPallets: acc.totalPallets + curr.palletsNeeded,
      }),
      { totalWeight: 0, totalPallets: 0 }
    );
  }, [results]);

  const handleQuantityChange = useCallback((itemId: string, value: string) => {
    const num = parseInt(value, 10);
    setQuantities((prev) => ({
      ...prev,
      [itemId]: isNaN(num) || num < 0 ? 0 : num,
    }));
  }, []);

  const handleReset = useCallback(() => {
    setQuantities(ITEMS.reduce<Record<string, number>>((acc, item) => ({ ...acc, [item.id]: 0 }), {}));
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        <Instructions />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          <div className="w-full lg:w-2/3 space-y-6">
            <div>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Inventory Calculator</h2>
                  <p className="text-slate-500 font-medium text-sm">Update quantities to recalculate shipping specs.</p>
                </div>
                <div className="hidden md:block text-right">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Master SKU List</span>
                  <div className="text-lg font-black text-slate-800 leading-none mt-1">{ITEMS.length} Items</div>
                </div>
              </div>
              <CalculatorTable 
                items={ITEMS} 
                results={results} 
                onQuantityChange={handleQuantityChange} 
              />
            </div>
          </div>

          <aside className="w-full lg:w-1/3">
            <SummaryCard 
              totals={totals} 
              results={results}
              onReset={handleReset} 
            />
          </aside>

        </div>
      </main>

      <footer className="mt-20 border-t border-slate-200 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm font-medium">
            &copy; {new Date().getFullYear()} ChairCo Logistics & Warehouse Ops. ProShip v2.5.0
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
