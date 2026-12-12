import { Loader2 } from 'lucide-react';

export function Spinner({ size = 'md', label }) {
  const sizeClass = size === 'lg' ? 'h-8 w-8' : size === 'sm' ? 'h-4 w-4' : 'h-6 w-6';
  return (
    <div className="flex flex-col items-center justify-center gap-2.5 py-8 text-slate-500 dark:text-zinc-400">
      <Loader2 className={`${sizeClass} animate-spin text-brand-600 dark:text-brand-400`} />
      {label && <p className="text-xs font-medium">{label}</p>}
    </div>
  );
}
