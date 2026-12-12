export function StatCard({ label, value, icon: Icon, tone = 'indigo', helper, onClick }) {
  const tones = {
    indigo: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
    emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400',
    amber: 'bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400',
    rose: 'bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-400',
    sky: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
    violet: 'bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400',
  };

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`flex w-full items-start justify-between rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-sm transition-all duration-150 dark:border-zinc-800 dark:bg-zinc-900 ${
        onClick
          ? 'cursor-pointer hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-soft dark:hover:border-zinc-700'
          : ''
      }`}
    >
      <div>
        <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">{label}</p>
        <p className="mt-1.5 text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
          {value}
        </p>
        {helper && <p className="mt-1 text-[11px] text-slate-400 dark:text-zinc-500">{helper}</p>}
      </div>
      {Icon && (
        <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${tones[tone]}`}>
          <Icon className="h-4 w-4" />
        </div>
      )}
    </Wrapper>
  );
}
