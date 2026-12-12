import { NavLink, useNavigate } from 'react-router-dom';
import {
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, countKey: null },
  { to: '/tasks', label: 'My Tasks', icon: ListTodo, countKey: 'pending' },
  { to: '/today', label: 'Today', icon: CalendarDays, countKey: 'today' },
  { to: '/upcoming', label: 'Upcoming', icon: CalendarClock, countKey: 'upcoming' },
  { to: '/completed', label: 'Completed', icon: CheckCircle2, countKey: 'completed' },
  { to: '/important', label: 'Important', icon: Star, countKey: 'important' },
  { to: '/categories', label: 'Categories', icon: FolderKanban, countKey: null },
  { to: '/settings', label: 'Settings', icon: Settings, countKey: null },
];

export function Sidebar({ stats, isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = (user?.name || 'U')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sidebarContent = (
    <div className="flex h-full flex-col border-r border-slate-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      {/* Logo & Brand */}
      <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5 dark:border-zinc-800/80">
        <NavLink
          to="/dashboard"
          onClick={onClose}
          className="flex items-center gap-2.5 text-slate-900 dark:text-zinc-50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-500 text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight">TaskFlow</span>
            <span className="ml-1.5 rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-300">
              PRO
            </span>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 lg:hidden dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
          Workspace
        </p>
        <nav className="mt-2 space-y-1" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ to, label, icon: Icon, countKey }) => {
            const count = countKey ? stats?.[countKey] : null;
            return (
              <NavLink
                key={to}
                to={to}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                      : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </span>
                {typeof count === 'number' && count > 0 && (
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Task Categories Section */}
        <div className="mt-7">
          <div className="flex items-center justify-between px-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              Categories
            </p>
            <NavLink
              to="/categories"
              onClick={onClose}
              className="text-[11px] font-medium text-brand-600 hover:underline dark:text-brand-400"
            >
              Manage
            </NavLink>
          </div>

          <div className="mt-2 space-y-1">
            {stats?.categories && stats.categories.length > 0 ? (
              stats.categories.slice(0, 6).map((cat) => (
                <NavLink
                  key={cat.name}
                  to={`/categories?selected=${encodeURIComponent(cat.name)}`}
                  onClick={onClose}
                  className="flex items-center justify-between rounded-xl px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                >
                  <span className="flex items-center gap-2 truncate">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-brand-500/70" />
                    <span className="truncate">{cat.name}</span>
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-zinc-500">
                    {cat.pending ?? cat.total}
                  </span>
                </NavLink>
              ))
            ) : (
              <p className="px-3 py-2 text-xs text-slate-400 dark:text-zinc-500">
                No categories yet
              </p>
            )}
          </div>
        </div>
      </div>

      {/* User Profile Footer */}
      <div className="border-t border-slate-100 p-3 dark:border-zinc-800/80">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-zinc-900">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-xs font-semibold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900 dark:text-zinc-100">
                {user?.name || 'User'}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-zinc-400">
                {user?.email || ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Log out"
            aria-label="Log out"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-rose-600 dark:hover:bg-zinc-800 dark:hover:text-rose-400"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile / Tablet Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <aside className="relative z-10 h-full w-72 max-w-[85vw]">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
}
