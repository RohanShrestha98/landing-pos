import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  LayoutGrid,
  Package,
  Receipt,
  Settings,
  Store,
  Users,
} from 'lucide-react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const BARS = [42, 58, 47, 66, 55, 78, 62, 84, 71, 92, 80, 96];
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

const STATS = [
  { label: 'Revenue', value: 48250, prefix: '$' },
  { label: 'Orders', value: 1294 },
  { label: 'Stores', value: 6 },
  { label: 'Team', value: 18 },
];

const NAV = [
  { icon: LayoutGrid, label: 'Dashboard', active: true },
  { icon: Receipt, label: 'POS' },
  { icon: Package, label: 'Inventory' },
  { icon: Store, label: 'Stores' },
  { icon: Users, label: 'Staff' },
  { icon: BarChart3, label: 'Reports' },
];

export default function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex">
        <aside className="hidden w-44 shrink-0 flex-col gap-1 border-r border-slate-100 bg-slate-50/80 p-3 sm:flex">
          <div className="mb-3 flex items-center gap-2 px-2 pt-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-gradient">
              <Store className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="font-display text-sm font-bold text-ink">Storely</span>
          </div>
          {NAV.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium ${
                active
                  ? 'bg-brand-blue/10 text-brand-blue-deep'
                  : 'text-muted hover:bg-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-muted">
            <Settings className="h-3.5 w-3.5" />
            Settings
          </div>
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-sm font-bold text-ink">Business Overview</p>
              <p className="text-[10px] text-muted">All stores · Last 12 months</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 ring-1 ring-emerald-200/70">
              <ArrowUpRight className="h-3 w-3" />
              18.2%
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {STATS.map(({ label, value, prefix }) => (
              <div key={label} className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-100">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-muted">
                  {label}
                </p>
                <p className="font-display text-sm font-bold text-ink sm:text-base">
                  <AnimatedCounter value={value} prefix={prefix ?? ''} />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 rounded-xl p-3 ring-1 ring-slate-100 bg-gradient-to-br from-brand-blue/5 to-brand-purple/5">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold text-ink">Sales Overview</p>
              <div className="flex gap-1">
                <span className="h-1.5 w-6 rounded-full bg-brand-blue" />
                <span className="h-1.5 w-6 rounded-full bg-brand-purple/40" />
              </div>
            </div>
            <div className="mt-2 flex h-24 items-end gap-1.5 sm:h-28">
              {BARS.map((height, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-1">
                  <motion.div
                    className="w-full rounded-t-md bg-brand-gradient"
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <span className="text-[7px] text-muted">{MONTHS[i]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              { name: 'Downtown Market', pct: 92, tone: 'bg-brand-blue' },
              { name: 'Riverside Grocers', pct: 74, tone: 'bg-brand-purple' },
            ].map((store) => (
              <div key={store.name} className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-100">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-ink">{store.name}</span>
                  <span className="text-muted">{store.pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    className={`h-full rounded-full ${store.tone}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${store.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
