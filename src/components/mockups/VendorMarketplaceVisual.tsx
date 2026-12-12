import { Check, Star, Truck } from 'lucide-react';

const VENDORS = [
  { name: 'Fresh Farms Co.', tag: 'Produce & Dairy', rating: '4.9' },
  { name: 'Brew Supply Co.', tag: 'Coffee & Tea', rating: '4.8' },
  { name: 'PackRight Goods', tag: 'Packaging', rating: '4.7' },
];

export function VendorMarketplaceVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <p className="font-display text-xs font-bold text-ink">Buy From Vendors</p>
        <span className="flex items-center gap-1 rounded-full bg-brand-purple/10 px-2 py-0.5 text-[10px] font-semibold text-brand-purple">
          <Truck className="h-3 w-3" /> 128 purchase orders
        </span>
      </div>
      <div className="space-y-2 p-4">
        {VENDORS.map((v) => (
          <div key={v.name} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-gradient-soft text-sm font-bold text-brand-purple ring-1 ring-brand-purple/20">
              {v.name.charAt(0)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-ink">{v.name}</p>
              <p className="text-[10px] text-muted">{v.tag} · catalog available</p>
            </div>
            <span className="flex items-center gap-1 text-[10px] font-semibold text-amber-500">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {v.rating}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue-deep">
              <Check className="h-3 w-3" /> Order
            </span>
          </div>
        ))}
        <div className="rounded-xl border border-dashed border-brand-purple/30 bg-brand-purple/5 p-3">
          <p className="text-[11px] font-semibold text-ink">PO #4821 · Brew Supply Co.</p>
          <p className="text-[10px] text-muted">Status: confirmed · arriving Thursday · reorder in 1 click</p>
        </div>
      </div>
    </div>
  );
}
