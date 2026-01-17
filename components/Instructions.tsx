
import React from 'react';
import { Icons } from '../constants';

const Instructions: React.FC = () => {
  return (
    <div className="bg-slate-900 text-white rounded-2xl shadow-2xl overflow-hidden border-4 border-blue-600">
      {/* Primary Header */}
      <div className="bg-blue-600 px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Icons.Truck />
          <div>
            <h2 className="text-2xl font-black uppercase tracking-tight leading-none">Operations Hub</h2>
            <p className="text-blue-100 text-xs font-bold mt-1 uppercase tracking-widest text-balance">Official Pallet Calculator & Dispatch Protocol</p>
          </div>
        </div>
        <div className="hidden sm:flex bg-blue-700 px-4 py-2 rounded-lg border border-blue-400/30 items-center gap-2">
           <span className="animate-pulse w-2 h-2 bg-green-400 rounded-full"></span>
           <span className="text-[10px] font-black uppercase tracking-tighter">Live Calculator Sync</span>
        </div>
      </div>

      <div className="p-8 space-y-10">
        {/* The 3-Step Guide */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-xl flex items-center justify-center text-2xl font-black shadow-lg">1</span>
              <h3 className="font-bold text-xl leading-tight">Enter Order Qty</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Find each item ordered in the table below and enter the total quantity. Total Weight and Pallets Needed update <span className="text-blue-400 font-bold italic underline">instantly</span>.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-xl flex items-center justify-center text-2xl font-black shadow-lg">2</span>
              <h3 className="font-bold text-xl leading-tight">Review Pallets</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              All counts are automatically rounded <span className="text-white font-bold underline">UP</span>. Partial pallets count as one full pallet. Pallet size: <span className="text-blue-400 font-bold">48 x 40 x 60</span>.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="flex-shrink-0 w-12 h-12 bg-blue-500 text-white rounded-xl flex items-center justify-center text-2xl font-black shadow-lg">3</span>
              <h3 className="font-bold text-xl leading-tight">Carrier Dispatch</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Use the <span className="text-white font-bold italic">"Copy for Email"</span> button in the summary box. Paste into an email to your carrier from the directory below.
            </p>
          </div>
        </div>

        {/* Carrier Directory & Reminders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-8 border-t border-slate-800">
          <div>
            <h4 className="text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <Icons.Mail /> Approved Carrier Directory
            </h4>
            <div className="space-y-3">
              {[
                { 
                  name: 'Unishippers', 
                  email: 'chairup@unishippers.com', 
                  note: 'Ships everywhere' 
                },
                { 
                  name: 'Day & Ross LTL', 
                  email: 'Ratequotes@dylt.com', 
                  note: 'Best rates: CA, FL, TX, LA, GA' 
                },
                { 
                  name: 'TQL (FTL)', 
                  email: 'SBoudreaux@tql.com', 
                  note: 'Large loads / Multiple stops (100-200 mi)' 
                },
              ].map((carrier) => (
                <div key={carrier.name} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 hover:border-blue-500 transition-all group flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="text-xs font-black text-white uppercase tracking-wider">{carrier.name}</div>
                      <div className="text-[10px] px-2 py-0.5 rounded bg-slate-700 text-slate-300 font-bold uppercase group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
                        {carrier.note}
                      </div>
                    </div>
                    <div className="text-sm font-medium text-blue-400/90 truncate select-all">{carrier.email}</div>
                  </div>
                  <div className="text-slate-600 group-hover:text-blue-500 ml-4 transition-colors">
                    <Icons.Mail />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
             <div className="flex items-start gap-3 bg-red-900/30 border border-red-500/50 p-4 rounded-xl h-full">
                <div className="text-red-400 mt-0.5"><Icons.AlertCircle /></div>
                <div>
                  <p className="text-sm font-black text-red-200 uppercase leading-none mb-1">Important Reminders</p>
                  <ul className="text-[11px] text-red-100/70 space-y-1.5 list-disc pl-3 mt-2">
                    <li>Confirm weight limits with carrier before final booking.</li>
                    <li>Do not modify unit weights or pallet fit values.</li>
                    <li>Verify all dimensions (48x40x60) before sealing.</li>
                    <li>TQL is for Full Truck Loads or heavy local multi-stops.</li>
                  </ul>
                </div>
             </div>
             <div className="flex items-center gap-3 bg-amber-900/20 border border-amber-500/30 p-4 rounded-xl">
                <div className="text-amber-400 flex-shrink-0"><Icons.Info /></div>
                <p className="text-[11px] font-medium text-amber-100 italic leading-snug">
                  Note: This tool is for internal estimation only. Final billing is determined by the carrier's re-weigh and audit.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Instructions;
