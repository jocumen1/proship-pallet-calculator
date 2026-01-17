
import React from 'react';
import { Icons } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Icons.Truck />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">PRO<span className="text-blue-400">SHIP</span></h1>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Pallet Logistics</p>
            </div>
          </div>
          <div className="hidden sm:block text-sm text-slate-300">
            Internal Operations Utility
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
