import { CheckCircle2, Package, Search, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const PRODUCTS = [
  { name: 'Cold Brew Concentrate', price: '$18.50 / case', match: 96, img: 264 },
  { name: 'Organic Granola Mix', price: '$12.75 / pack', match: 88, img: 292 },
  { name: 'Ceramic Mugs, Set of 6', price: '$24.00 / box', match: 81, img: 302 },
];

export default function VendorMockup() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="bg-brand-gradient px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 ring-1 ring-white/25">
              <ShoppingBag className="h-4 w-4 text-white" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">Vendor Marketplace</p>
              <p className="text-[10px] text-white/70">Source inventory from verified vendors</p>
            </div>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold text-white ring-1 ring-white/25">
            1,240 vendors
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/90 px-3 py-2">
          <Search className="h-3.5 w-3.5 text-muted" />
          <span className="text-[11px] text-muted">Search products, brands, categories…</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 p-4">
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-100"
          >
            <div className="h-12 overflow-hidden rounded-lg">
              <img
                src={`https://images.pexels.com/photos/${p.img}/pexels-photo-${p.img}.jpeg?auto=compress&cs=tinysrgb&w=240&h=140&fit=crop`}
                alt={p.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-1.5 truncate text-[10px] font-semibold text-ink">{p.name}</p>
            <p className="text-[9px] text-muted">{p.price}</p>
            <div className="mt-1 flex items-center gap-1">
              <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
              <span className="text-[9px] font-medium text-muted">{p.match}% match</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-2.5">
        <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted">
          <Package className="h-3.5 w-3.5" />
          PO #4821 sent to Fresh Farms Co.
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-600 ring-1 ring-emerald-200/70">
          <CheckCircle2 className="h-3 w-3" />
          Confirmed
        </span>
      </div>
    </div>
  );
}
