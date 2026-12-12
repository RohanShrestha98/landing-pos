import { MapPin, Store as StoreIcon, Users } from 'lucide-react';

const STORES = [
  { name: 'Downtown Market', staff: 6, tone: 'from-brand-blue to-brand-blue-deep' },
  { name: 'Riverside Grocers', staff: 4, tone: 'from-brand-purple to-brand-purple-deep' },
  { name: 'Westfield Kiosk', staff: 2, tone: 'from-sky-500 to-brand-blue' },
];

export function MultiStoreVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between">
        <p className="font-display text-xs font-bold text-ink">Your Stores</p>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 ring-1 ring-emerald-200/70">
          All open
        </span>
      </div>
      <div className="mt-3 space-y-2">
        {STORES.map((store) => (
          <div key={store.name} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
            <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${store.tone}`}>
              <StoreIcon className="h-4 w-4 text-white" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-ink">{store.name}</p>
              <p className="flex items-center gap-1 text-[10px] text-muted">
                <MapPin className="h-3 w-3" /> Store profile · hours · website
              </p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-muted ring-1 ring-slate-200">
              <Users className="h-3 w-3" /> {store.staff}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
