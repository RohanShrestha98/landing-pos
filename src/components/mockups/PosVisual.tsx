import { motion } from 'framer-motion';
import {
  Banknote,
  CreditCard,
  Clock,
  ScanBarcode,
  Search,
} from 'lucide-react';

const CART = [
  { name: 'Espresso Beans 250g', price: '$8.90' },
  { name: 'Oat Milk 1L', price: '$3.40' },
  { name: 'Ceramic Mug', price: '$6.20' },
];

export function PosVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <Search className="h-3.5 w-3.5 text-muted" />
        <span className="text-[11px] text-muted">Search or scan barcode…</span>
        <span className="ml-auto flex items-center gap-1 rounded-md bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue-deep">
          <ScanBarcode className="h-3 w-3" /> Scan
        </span>
      </div>
      <div className="space-y-1.5 p-4">
        {CART.map((item) => (
          <div key={item.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-[11px]">
            <span className="font-medium text-ink">{item.name}</span>
            <span className="text-muted">{item.price}</span>
          </div>
        ))}
        <div className="flex justify-between px-3 pt-2 text-[11px] font-semibold text-ink">
          <span>Total (incl. tax)</span>
          <span>$18.50</span>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {[
            { icon: Banknote, label: 'Cash' },
            { icon: CreditCard, label: 'Card' },
            { icon: Clock, label: 'Split' },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 rounded-lg bg-brand-gradient py-2 text-white"
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="text-[10px] font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
