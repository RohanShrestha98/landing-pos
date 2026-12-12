import { Globe, ShoppingBag } from 'lucide-react';

const CATALOG = [
  { name: 'Espresso Beans 250g', price: '$8.90', img: 264 },
  { name: 'Ceramic Mug', price: '$6.20', img: 302 },
  { name: 'Chocolate Bar 500g', price: '$4.50', img: 292 },
];

export function EcommerceVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="bg-brand-gradient px-4 py-3">
        <div className="flex items-center justify-between">
          <p className="font-display text-xs font-bold text-white">Downtown Market · Online</p>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white ring-1 ring-white/25">
            <Globe className="h-3 w-3" /> yourstore.storely.shop
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
          <p className="text-[10px] text-muted">Open today · 8:00 – 20:00 · 142 Main St</p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {CATALOG.map((p) => (
            <div key={p.name} className="overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-100">
              <img
                src={`https://images.pexels.com/photos/${p.img}/pexels-photo-${p.img}.jpeg?auto=compress&cs=tinysrgb&w=200&h=120&fit=crop`}
                alt={p.name}
                className="h-14 w-full object-cover"
                loading="lazy"
              />
              <div className="p-2">
                <p className="truncate text-[10px] font-semibold text-ink">{p.name}</p>
                <p className="text-[10px] font-semibold text-brand-blue-deep">{p.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-100">
          <span className="flex items-center gap-1.5 text-[10px] text-muted">
            <ShoppingBag className="h-3.5 w-3.5" /> Online orders sync to your dashboard
          </span>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 ring-1 ring-emerald-200/70">
            In stock
          </span>
        </div>
      </div>
    </div>
  );
}
