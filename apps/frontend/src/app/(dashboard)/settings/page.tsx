'use client';

import { useState } from 'react';
import { useAuthContext } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert } from '@/components/ui/alert';
import { Spinner } from '@/components/ui/spinner';
import { Select } from '@/components/ui/select';
import { User, Lock, Bell, Globe, Key, Trash2 } from 'lucide-react';

type Tab = 'profile' | 'security' | 'notifications' | 'api';

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'api', label: 'API Keys', icon: Key },
];

export default function SettingsPage() {
  const { user } = useAuthContext();
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profileForm, setProfileForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    company: '',
    timezone: 'UTC',
    language: 'en',
  });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Manage your account preferences and settings.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tab navigation */}
        <nav className="lg:w-52 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === id
                  ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        {/* Content */}
        <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-6">
          {saved && (
            <Alert variant="success">Settings saved successfully!</Alert>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <>
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-0.5">
                  Profile Information
                </h2>
                <p className="text-sm text-slate-500">Update your personal details.</p>
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-brand-100 dark:bg-brand-900/40 rounded-xl flex items-center justify-center text-2xl font-bold text-brand-700">
                  {(user?.name ?? 'U').charAt(0).toUpperCase()}
                </div>
                <div>
                  <Button variant="outline" size="sm">
                    Upload photo
                  </Button>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 2MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Full name
                  </label>
                  <Input
                    value={profileForm.name}
                    onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Email address
                  </label>
                  <Input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Company
                  </label>
                  <Input
                    value={profileForm.company}
                    onChange={(e) => setProfileForm((p) => ({ ...p, company: e.target.value }))}
                    placeholder="Acme Corp"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Timezone
                  </label>
                  <Select
                    value={profileForm.timezone}
                    onChange={(e) => setProfileForm((p) => ({ ...p, timezone: e.target.value }))}
                  >
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">Eastern Time</option>
                    <option value="America/Los_Angeles">Pacific Time</option>
                    <option value="Europe/London">London</option>
                    <option value="Europe/Paris">Paris</option>
                    <option value="Asia/Tokyo">Tokyo</option>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Interface language
                  </label>
                  <Select
                    value={profileForm.language}
                    onChange={(e) => setProfileForm((p) => ({ ...p, language: e.target.value }))}
                  >
                    <option value="en">English</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                    <option value="es">Español</option>
                    <option value="ja">日本語</option>
                    <option value="zh">中文</option>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-slate-700">
                <Button variant="primary" size="md" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <span className="flex items-center gap-2">
                      <Spinner size="sm" />
                      Saving...
                    </span>
                  ) : (
                    'Save changes'
                  )}
                </Button>
              </div>
            </>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <>
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-0.5">
                  Security
                </h2>
                <p className="text-sm text-slate-500">Manage your password and 2FA settings.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Current password
                  </label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    New password
                  </label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Confirm new password
                  </label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <Button variant="primary" size="md">
                  Update password
                </Button>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      Two-factor authentication
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Enable 2FA
                  </Button>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-600">Danger Zone</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                    <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <>
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-0.5">
                  Notifications
                </h2>
                <p className="text-sm text-slate-500">Choose what you want to be notified about.</p>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Translation completed', description: 'When a project finishes', defaultChecked: true },
                  { label: 'Order delivered', description: 'When your order is ready', defaultChecked: true },
                  { label: 'Usage warnings', description: 'When you\'re near your limit', defaultChecked: true },
                  { label: 'Billing receipts', description: 'Monthly invoice emails', defaultChecked: true },
                  { label: 'Product updates', description: 'New features and improvements', defaultChecked: false },
                  { label: 'Marketing emails', description: 'Tips, case studies, offers', defaultChecked: false },
                ].map(({ label, description, defaultChecked }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-slate-100 dark:border-slate-700 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
                      <p className="text-xs text-slate-500">{description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
                      <div className="w-10 h-5 bg-slate-200 dark:bg-slate-600 peer-focus:ring-2 peer-focus:ring-brand-500 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600" />
                    </label>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-slate-700">
                <Button variant="primary" size="md" onClick={handleSave}>
                  Save preferences
                </Button>
              </div>
            </>
          )}

          {/* API Keys Tab */}
          {activeTab === 'api' && (
            <>
              <div>
                <h2 className="text-base font-semibold text-slate-900 dark:text-white mb-0.5">
                  API Keys
                </h2>
                <p className="text-sm text-slate-500">
                  Manage API keys for programmatic access to Transly.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Production Key', key: 'tk_live_•••••••••••••abc123', created: '2025-01-15' },
                  { name: 'Test Key', key: 'tk_test_•••••••••••••xyz789', created: '2025-03-10' },
                ].map((k) => (
                  <div
                    key={k.name}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700"
                  >
                    <div className="flex items-center gap-3">
                      <Key className="w-4 h-4 text-slate-400" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{k.name}</p>
                        <p className="text-xs font-mono text-slate-500">{k.key}</p>
                        <p className="text-xs text-slate-400 mt-0.5">Created {k.created}</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      Revoke
                    </Button>
                  </div>
                ))}
              </div>

              <Button variant="outline" size="md">
                <Key className="w-4 h-4 mr-2" />
                Generate New Key
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
