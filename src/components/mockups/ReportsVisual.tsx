import { motion } from 'framer-motion';
import { BarChart3, TrendingUp } from 'lucide-react';

const BARS = [35, 52, 44, 68, 58, 76, 65, 88];

export function ReportsVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <p className="font-display text-xs font-bold text-ink">Sales Reports</p>
        <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 ring-1 ring-emerald-200/70">
          <TrendingUp className="h-3 w-3" /> +18.2%
        </span>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Revenue', value: '$48,250' },
            { label: 'Sales', value: '1,294' },
            { label: 'Avg. Sale', value: '$37.29' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-100">
              <p className="text-[9px] font-semibold uppercase tracking-wider text-muted">{s.label}</p>
              <p className="font-display text-sm font-bold text-ink">{s.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex h-28 items-end gap-2">
          {BARS.map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-md bg-brand-gradient"
              initial={{ height: 0 }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-blue/5 p-2.5 ring-1 ring-brand-blue/15">
          <BarChart3 className="h-3.5 w-3.5 text-brand-blue-deep" />
          <p className="text-[10px] text-muted">Store-wise comparison and product performance included.</p>
        </div>
      </div>
    </div>
  );
}
