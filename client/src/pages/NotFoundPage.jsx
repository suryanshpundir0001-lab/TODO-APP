import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/common/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-zinc-950">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-zinc-50">Page not found</h1>
      <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-zinc-400">
        The workspace page you&apos;re looking for doesn&apos;t exist or was moved.
      </p>
      <Link to="/dashboard" className="mt-6">
        <Button>
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Button>
      </Link>
    </div>
  );
}
