
import React from 'react';
import { ProductItem } from './types';

export const ITEMS: ProductItem[] = [
  { id: '1', name: 'Outdoor chair (808)', unitWeight: 8, fitPerPallet: 20 },
  { id: '2', name: 'Outdoor chair (824)', unitWeight: 9, fitPerPallet: 20 },
  { id: '3', name: 'Outdoor chair (large)', unitWeight: 12, fitPerPallet: 16 },
  { id: '4', name: 'Indoor Chairs (bentwood)', unitWeight: 10, fitPerPallet: 16 },
  { id: '5', name: 'Indoor Chairs heavy', unitWeight: 16, fitPerPallet: 14 },
  { id: '6', name: 'Fanback arm chair', unitWeight: 14, fitPerPallet: 12 },
  { id: '7', name: 'Backless stools (316)', unitWeight: 10, fitPerPallet: 14 },
  { id: '8', name: 'Backless stools (115)', unitWeight: 11, fitPerPallet: 16 },
  { id: '9', name: 'Bar Stools (500)', unitWeight: 15, fitPerPallet: 14 },
  { id: '10', name: 'Bar Stools (large)', unitWeight: 20, fitPerPallet: 10 },
  { id: '11', name: 'Table tops small', unitWeight: 27, fitPerPallet: 30 },
  { id: '12', name: 'Table tops large', unitWeight: 24, fitPerPallet: 10 },
  { id: '13', name: 'Teak tops 24x24', unitWeight: 10, fitPerPallet: 40 },
  { id: '14', name: 'Teak tops 32x32', unitWeight: 20, fitPerPallet: 10 },
  { id: '15', name: 'Table bases', unitWeight: 25, fitPerPallet: 28 },
  { id: '16', name: 'Bistro Stools (600)', unitWeight: 12, fitPerPallet: 16 },
];

export const Icons = {
  Truck: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-5h-7v6h2"/><path d="M13 9h4l3 3"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
  ),
  Package: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
  ),
  Info: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
  ),
  RotateCcw: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
  ),
  AlertCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
  ),
  Mail: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></svg>
  ),
  Copy: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  )
};
