const avatarColors = ['bg-brand-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'];

function Avatar({ i, initials }) {
  return (
    <div
      className={`w-6 h-6 rounded-full ${avatarColors[i % avatarColors.length]} text-white text-[10px] font-semibold flex items-center justify-center ring-2 ring-white`}
    >
      {initials}
    </div>
  );
}

const tasks = [
  { name: 'Design new onboarding flow', status: 'In Progress', color: 'bg-amber-100 text-amber-700', progress: 65 },
  { name: 'Automate weekly report emails', status: 'Done', color: 'bg-emerald-100 text-emerald-700', progress: 100 },
  { name: 'Client feedback review', status: 'Blocked', color: 'bg-rose-100 text-rose-700', progress: 20 },
  { name: 'Q3 roadmap planning', status: 'In Progress', color: 'bg-amber-100 text-amber-700', progress: 40 },
];

export default function DashboardPreview({ compact = false }) {
  return (
    <div
      className={`w-full rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden ${
        compact ? '' : ''
      }`}
    >
      {/* window chrome */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-slate-100 bg-slate-50">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 text-xs text-ink2 font-medium">FlowPilot — Product Launch workspace</span>
      </div>

      <div className="flex">
        {/* sidebar */}
        <div className="hidden sm:flex flex-col gap-1 w-40 shrink-0 border-r border-slate-100 p-3">
          {['Overview', 'Tasks', 'Automations', 'Team', 'Reports'].map((item, i) => (
            <div
              key={item}
              className={`text-xs px-2.5 py-1.5 rounded-lg ${
                i === 1 ? 'bg-brand-50 text-brand-700 font-medium' : 'text-ink2'
              }`}
            >
              {item}
            </div>
          ))}
        </div>

        {/* main panel */}
        <div className="flex-1 p-4 sm:p-5">
          {/* stat row */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] uppercase tracking-wide text-ink2">Active tasks</p>
              <p className="text-lg font-bold text-ink mt-1">128</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] uppercase tracking-wide text-ink2">Completed</p>
              <p className="text-lg font-bold text-ink mt-1">64%</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] uppercase tracking-wide text-ink2">Automations</p>
              <p className="text-lg font-bold text-ink mt-1">12</p>
            </div>
          </div>

          {/* task board */}
          <div className="space-y-2.5">
            {tasks.map((t) => (
              <div
                key={t.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="text-xs font-medium text-ink truncate">{t.name}</p>
                  <div className="mt-1.5 h-1.5 w-24 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-brand-500 rounded-full" style={{ width: `${t.progress}%` }} />
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-[10px] font-medium px-2 py-1 rounded-full ${t.color}`}>{t.status}</span>
                  <div className="hidden sm:flex -space-x-1.5">
                    <Avatar i={0} initials="J" />
                    <Avatar i={1} initials="M" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
