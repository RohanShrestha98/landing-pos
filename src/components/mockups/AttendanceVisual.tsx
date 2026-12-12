import { LogIn, LogOut, Timer } from 'lucide-react';

const RECORDS = [
  { name: 'Sample Employee', in: '08:58', out: '17:02', status: 'Completed', late: false },
  { name: 'Sample Employee', in: '09:14', out: '—', status: 'On shift', late: true },
];

export function AttendanceVisual() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lifted ring-1 ring-slate-900/5">
      <div className="flex items-center justify-between bg-brand-gradient px-4 py-3">
        <p className="font-display text-xs font-bold text-white">Attendance · Today</p>
        <div className="flex gap-2">
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white ring-1 ring-white/25">
            <LogIn className="h-3 w-3" /> Clock in
          </span>
          <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white ring-1 ring-white/25">
            <LogOut className="h-3 w-3" /> Clock out
          </span>
        </div>
      </div>
      <div className="divide-y divide-slate-100">
        {RECORDS.map((r, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-ink">{r.name}</p>
              <p className="text-[10px] text-muted">
                In {r.in} · Out {r.out}
              </p>
            </div>
            {r.late ? (
              <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-600 ring-1 ring-amber-200/70">
                <Timer className="h-3 w-3" /> Late arrival
              </span>
            ) : (
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 ring-1 ring-emerald-200/70">
                {r.status}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-2.5">
        <p className="text-[10px] text-muted">
          Working hours, history, and attendance reports are tracked per employee.
        </p>
      </div>
    </div>
  );
}
