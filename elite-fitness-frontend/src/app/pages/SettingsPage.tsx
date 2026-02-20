import { useState } from 'react';
import { useNavigate } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { 
  ArrowLeft, Save, Bell, Lock, User, Building, 
  CreditCard, Mail, Globe, Shield, Clock, Settings as SettingsIcon
} from 'lucide-react';

export function SettingsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'gym', label: 'Gym Info', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/admin')}
            className="mb-4 flex items-center gap-2 text-[#475569] hover:text-[#0c4a6e] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2">Settings</h1>
              <p className="text-[#475569]">Manage your gym and account settings</p>
            </div>
            <button className="px-6 py-3 rounded-full bg-[#10b981] text-white hover:bg-[#059669] transition-all flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <GlassCard className="p-4">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeTab === tab.id
                          ? 'bg-[#0c4a6e] text-white'
                          : 'text-[#475569] hover:bg-white/40'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'general' && (
              <GlassCard className="p-6">
                <h2 className="text-2xl font-bold text-[#0f172a] mb-6">General Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Time Zone
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]">
                      <option>UTC-8 (Pacific Time)</option>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC+0 (London)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Language
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Date Format
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'profile' && (
              <GlassCard className="p-6">
                <h2 className="text-2xl font-bold text-[#0f172a] mb-6">Profile Settings</h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white text-3xl font-bold">
                      AD
                    </div>
                    <button className="px-6 py-2 rounded-full bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-all">
                      Change Photo
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Admin User"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue="admin@gym.com"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      defaultValue="+1 234-567-8900"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'gym' && (
              <GlassCard className="p-6">
                <h2 className="text-2xl font-bold text-[#0f172a] mb-6">Gym Information</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Gym Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Elite Fitness Center"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      defaultValue="123 Fitness Street, Health City, HC 12345"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        defaultValue="+1 800-GYM-FLEX"
                        className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="info@elitefitness.com"
                        className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Website
                    </label>
                    <input
                      type="url"
                      defaultValue="https://elitefitness.com"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Operating Hours
                    </label>
                    <textarea
                      rows={4}
                      defaultValue="Monday - Friday: 5:00 AM - 11:00 PM&#10;Saturday - Sunday: 7:00 AM - 9:00 PM"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'notifications' && (
              <GlassCard className="p-6">
                <h2 className="text-2xl font-bold text-[#0f172a] mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { title: 'New Member Registration', desc: 'Get notified when new members sign up' },
                    { title: 'Payment Received', desc: 'Notifications for successful payments' },
                    { title: 'Class Cancellations', desc: 'Alert when classes are cancelled' },
                    { title: 'Low Inventory', desc: 'Merchandise stock alerts' },
                    { title: 'Staff Updates', desc: 'Trainer and staff schedule changes' },
                    { title: 'System Maintenance', desc: 'Important system updates' },
                  ].map((item) => (
                    <div key={item.title} className="flex items-center justify-between p-4 rounded-xl bg-white/30">
                      <div>
                        <p className="font-semibold text-[#0f172a]">{item.title}</p>
                        <p className="text-sm text-[#475569]">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-white/60 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#10b981]"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {activeTab === 'billing' && (
              <GlassCard className="p-6">
                <h2 className="text-2xl font-bold text-[#0f172a] mb-6">Billing Settings</h2>
                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-white/30">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-semibold text-[#0f172a]">Current Plan</p>
                        <p className="text-2xl font-bold text-[#7c3aed]">Professional</p>
                      </div>
                      <button className="px-4 py-2 rounded-full bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-all">
                        Upgrade
                      </button>
                    </div>
                    <p className="text-sm text-[#475569]">$299/month · Renews on Feb 1, 2024</p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Payment Method
                    </label>
                    <div className="p-4 rounded-xl bg-white/30 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-6 h-6 text-[#0c4a6e]" />
                        <div>
                          <p className="font-semibold text-[#0f172a]">•••• •••• •••• 4242</p>
                          <p className="text-sm text-[#475569]">Expires 12/25</p>
                        </div>
                      </div>
                      <button className="text-[#7c3aed] font-semibold hover:text-[#6d28d9]">
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}

            {activeTab === 'security' && (
              <GlassCard className="p-6">
                <h2 className="text-2xl font-bold text-[#0f172a] mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter current password"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0f172a] mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      className="w-full px-4 py-3 rounded-xl backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] focus:outline-none focus:border-[#0c4a6e]"
                    />
                  </div>
                  <button className="w-full py-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all font-semibold">
                    Update Password
                  </button>
                  <div className="pt-6 border-t border-white/30">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white/30">
                      <div>
                        <p className="font-semibold text-[#0f172a]">Two-Factor Authentication</p>
                        <p className="text-sm text-[#475569]">Add an extra layer of security</p>
                      </div>
                      <button className="px-4 py-2 rounded-full bg-[#10b981] text-white hover:bg-[#059669] transition-all">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
