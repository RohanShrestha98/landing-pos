import { CalendarDays, Clock3, UserRound } from 'lucide-react';

const STAFF = [
  { name: 'Sample Staff Member', role: 'Store Manager', shift: 'Mon–Fri · 9:00–17:00' },
  { name: 'Sample Staff Member', role: 'Cashier', shift: 'Tue–Sat · 11:00–19:00' },
];

export function StaffVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-4 py-2.5">
        <p className="font-display text-xs font-bold text-ink">Team & Shifts</p>
        <span className="flex items-center gap-1 rounded-full bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue-deep">
          <CalendarDays className="h-3 w-3" /> Weekly schedule
        </span>
      </div>
      <div className="space-y-2 p-4">
        {STAFF.map((s, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-gradient">
              <UserRound className="h-4 w-4 text-white" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold text-ink">{s.name}</p>
              <p className="text-[10px] text-muted">{s.role} · hourly pay configured</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-muted ring-1 ring-slate-200">
              <Clock3 className="h-3 w-3" /> {s.shift}
            </span>
          </div>
        ))}
        <div className="grid grid-cols-7 gap-1.5 pt-1">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
            <div key={day} className="rounded-lg bg-slate-50 py-1.5 text-center ring-1 ring-slate-100">
              <p className="text-[9px] font-medium text-muted">{day}</p>
              <div
                className={`mx-auto mt-1 h-1.5 w-4/5 rounded-full ${i < 5 ? 'bg-brand-blue' : 'bg-slate-200'}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
