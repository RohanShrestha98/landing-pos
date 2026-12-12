import { CheckCircle2, Clock, Package } from 'lucide-react';

const ORDERS = [
  { id: '#1042', customer: 'Walk-in · Register 2', status: 'Completed', tone: 'text-emerald-600 bg-emerald-50 ring-emerald-200/70' },
  { id: '#1043', customer: 'Online order', status: 'Pending', tone: 'text-amber-600 bg-amber-50 ring-amber-200/70' },
  { id: '#1044', customer: 'Phone order', status: 'Processing', tone: 'text-brand-blue-deep bg-brand-blue/10 ring-brand-blue/20' },
];

export function OrdersVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <p className="font-display text-xs font-bold text-ink">Orders</p>
        <span className="flex items-center gap-1 text-[10px] font-semibold text-muted">
          <Package className="h-3 w-3" /> Today
        </span>
      </div>
      <div className="divide-y divide-slate-100">
        {ORDERS.map((o) => (
          <div key={o.id} className="flex items-center gap-3 px-4 py-2.5">
            <span className="font-mono text-[11px] font-semibold text-ink">{o.id}</span>
            <span className="min-w-0 flex-1 truncate text-[10px] text-muted">{o.customer}</span>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${o.tone}`}>
              {o.status}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 border-t border-slate-100 bg-slate-50/70 px-4 py-2 text-[10px] text-muted">
        <Clock className="h-3 w-3" /> Full order history with details on every sale
      </div>
    </div>
  );
}
