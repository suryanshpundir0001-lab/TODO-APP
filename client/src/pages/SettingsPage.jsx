import { useState } from 'react';
import { Lock, Moon, Sun, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';

export function SettingsPage() {
  const { user, updateUser } = useAuth();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [savingPassword, setSavingPassword] = useState(false);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    if (!profile.name.trim() || profile.name.trim().length < 2) {
      toast.error('Name must be at least 2 characters.', 'Invalid name');
      return;
    }
    setSavingProfile(true);
    try {
      const updated = await authService.updateProfile({ name: profile.name.trim() });
      updateUser(updated);
      toast.success('Your profile information has been saved.', 'Profile updated');
    } catch (err) {
      toast.error(err.message, 'Update failed');
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    if (!passwords.currentPassword || !passwords.newPassword) {
      toast.error('Please fill in both password fields.', 'Missing fields');
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters.', 'Weak password');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match.', 'Mismatch');
      return;
    }

    setSavingPassword(true);
    try {
      await authService.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      toast.success('Your password has been updated securely.', 'Password changed');
    } catch (err) {
      toast.error(err.message, 'Password update failed');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
          Manage your profile, security, and workspace appearance.
        </p>
      </div>

      {/* Appearance */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Appearance</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
          Choose how TaskFlow looks on this device.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              theme === 'light'
                ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/20 dark:bg-brand-500/10'
                : 'border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60'
            }`}
          >
            <Sun className="h-5 w-5 text-amber-500" />
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">Light Mode</p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">Crisp daylight theme</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              theme === 'dark'
                ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/20 dark:bg-brand-500/10'
                : 'border-slate-200 hover:bg-slate-50 dark:border-zinc-800 dark:hover:bg-zinc-800/60'
            }`}
          >
            <Moon className="h-5 w-5 text-indigo-400" />
            <div>
              <p className="text-xs font-semibold text-slate-900 dark:text-zinc-100">Dark Mode</p>
              <p className="text-[11px] text-slate-500 dark:text-zinc-400">Low-glare night theme</p>
            </div>
          </button>
        </div>
      </section>

      {/* Profile */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Profile</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
          Update your display name. Email is tied to your account login.
        </p>

        <form onSubmit={handleProfileSave} className="mt-4 space-y-4">
          <Input
            label="Full name"
            name="name"
            icon={User}
            value={profile.name}
            onChange={(e) => setProfile((prev) => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Email address"
            name="email"
            type="email"
            value={profile.email}
            disabled
            className="cursor-not-allowed opacity-70"
          />
          <div className="flex justify-end">
            <Button type="submit" loading={savingProfile}>
              Save Profile
            </Button>
          </div>
        </form>
      </section>

      {/* Security / Change Password */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Security</h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
          Update your password to keep your workspace secure.
        </p>

        <form onSubmit={handlePasswordSave} className="mt-4 space-y-4">
          <Input
            label="Current password"
            name="currentPassword"
            type="password"
            icon={Lock}
            value={passwords.currentPassword}
            onChange={(e) =>
              setPasswords((prev) => ({ ...prev, currentPassword: e.target.value }))
            }
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="New password"
              name="newPassword"
              type="password"
              icon={Lock}
              value={passwords.newPassword}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, newPassword: e.target.value }))
              }
            />
            <Input
              label="Confirm new password"
              name="confirmPassword"
              type="password"
              icon={Lock}
              value={passwords.confirmPassword}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, confirmPassword: e.target.value }))
              }
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" loading={savingPassword}>
              Update Password
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
