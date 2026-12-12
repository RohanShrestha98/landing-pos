import { AlertTriangle, Barcode, Box } from 'lucide-react';

const PRODUCTS = [
  { sku: 'CF-250', name: 'Coffee Beans 250g', stock: '128', low: false },
  { sku: 'OM-1L', name: 'Oat Milk 1L', stock: '12', low: true },
  { sku: 'MG-6S', name: 'Ceramic Mugs (6)', stock: '64', low: false },
  { sku: 'CH-500', name: 'Chocolate Bars 500g', stock: '3', low: true },
];

export function InventoryVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <p className="font-display text-xs font-bold text-ink">Inventory</p>
        <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-600 ring-1 ring-amber-200/70">
          <AlertTriangle className="h-3 w-3" /> 2 low stock
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {PRODUCTS.map((p) => (
          <div key={p.sku} className="flex items-center gap-3 px-4 py-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-blue/10">
              <Box className="h-3.5 w-3.5 text-brand-blue-deep" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-ink">{p.name}</p>
              <p className="flex items-center gap-1 text-[10px] text-muted">
                <Barcode className="h-3 w-3" /> SKU {p.sku}
              </p>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                p.low
                  ? 'bg-amber-50 text-amber-600 ring-1 ring-amber-200/70'
                  : 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/70'
              }`}
            >
              {p.stock} in stock
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
