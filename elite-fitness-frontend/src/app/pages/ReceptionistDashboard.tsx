import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { 
  Users, UserPlus, CreditCard, QrCode, Calendar, 
  LogOut, CheckCircle, Clock, DollarSign, Search,
  X, Check
} from 'lucide-react';

export function ReceptionistDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const todayCheckIns = [
    { id: 1, name: 'Jordan Smith', memberId: 'M1245', time: '08:45 AM', status: 'checked-in' },
    { id: 2, name: 'Emily Davis', memberId: 'M1156', time: '09:20 AM', status: 'checked-in' },
    { id: 3, name: 'Michael Brown', memberId: 'M1387', time: '10:05 AM', status: 'checked-in' },
    { id: 4, name: 'Sarah Wilson', memberId: 'M1492', time: '10:30 AM', status: 'checked-in' },
  ];

  const pendingPayments = [
    { id: 1, name: 'Alex Thompson', plan: 'Pro Monthly', amount: 99, dueDate: '2026-01-28' },
    { id: 2, name: 'Lisa Martinez', plan: 'Elite Annual', amount: 1199, dueDate: '2026-01-26' },
    { id: 3, name: 'David Lee', plan: 'Starter Monthly', amount: 49, dueDate: '2026-01-30' },
  ];

  const recentRegistrations = [
    { id: 1, name: 'Chris Anderson', plan: 'Pro Monthly', date: '2026-01-24', status: 'active' },
    { id: 2, name: 'Nina Patel', plan: 'Starter Monthly', date: '2026-01-23', status: 'active' },
  ];

  return (
    <div className="min-h-screen p-6 pb-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#1e2a3a] mb-2">Reception Desk</h1>
              <p className="text-[#5a6675]">Welcome back, {user?.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Today's Check-ins"
            value="47"
            change="Active now: 32"
            icon={CheckCircle}
            trend="up"
          />
          <StatCard
            title="New Registrations"
            value="8"
            change="This week"
            icon={UserPlus}
            trend="up"
          />
          <StatCard
            title="Pending Payments"
            value="$2,347"
            change="3 members"
            icon={CreditCard}
            trend="neutral"
          />
          <StatCard
            title="Active Members"
            value="276"
            change="Total enrolled"
            icon={Users}
            trend="neutral"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link to="/receptionist/checkin">
            <GlassCard 
              className="p-6 cursor-pointer text-center"
              hover
            >
              <div className="w-16 h-16 rounded-full bg-[#059669]/20 flex items-center justify-center mx-auto mb-4">
                <QrCode className="w-8 h-8 text-[#059669]" />
              </div>
              <h3 className="font-semibold text-[#0f172a] mb-2">Member Check-in</h3>
              <p className="text-sm text-[#475569]">Scan QR or manual entry</p>
            </GlassCard>
          </Link>

          <GlassCard 
            className="p-6 cursor-pointer text-center"
            hover
            onClick={() => setShowRegister(true)}
          >
            <div className="w-16 h-16 rounded-full bg-[#06b6d4]/20 flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-8 h-8 text-[#06b6d4]" />
            </div>
            <h3 className="font-semibold text-[#0f172a] mb-2">New Registration</h3>
            <p className="text-sm text-[#475569]">Register new member</p>
          </GlassCard>

          <GlassCard className="p-6 cursor-pointer text-center" hover>
            <div className="w-16 h-16 rounded-full bg-[#f97316]/20 flex items-center justify-center mx-auto mb-4">
              <CreditCard className="w-8 h-8 text-[#f97316]" />
            </div>
            <h3 className="font-semibold text-[#0f172a] mb-2">Process Payment</h3>
            <p className="text-sm text-[#475569]">Handle renewals & fees</p>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Today's Check-ins */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#1e2a3a]">Recent Check-ins</h2>
              <span className="text-sm text-[#5a6675]">{todayCheckIns.length} today</span>
            </div>
            <div className="space-y-3">
              {todayCheckIns.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/30">
                  <div className="w-10 h-10 rounded-full bg-[#6b9080]/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-[#6b9080]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#2a3240]">{item.name}</p>
                    <p className="text-sm text-[#5a6675]">ID: {item.memberId}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#2a3240]">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Pending Payments */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#1e2a3a]">Pending Payments</h2>
              <span className="text-sm text-[#5a6675]">{pendingPayments.length} pending</span>
            </div>
            <div className="space-y-3">
              {pendingPayments.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/30">
                  <div className="w-10 h-10 rounded-full bg-[#d4a373]/20 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-5 h-5 text-[#d4a373]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#2a3240]">{item.name}</p>
                    <p className="text-sm text-[#5a6675]">{item.plan}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#2a3240]">${item.amount}</p>
                    <p className="text-xs text-[#8b95a5]">Due: {item.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Recent Registrations */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Recent Registrations</h2>
          <div className="space-y-3">
            {recentRegistrations.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/30">
                <div className="w-10 h-10 rounded-full bg-[#4ecdc4]/20 flex items-center justify-center flex-shrink-0">
                  <UserPlus className="w-5 h-5 text-[#4ecdc4]" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[#2a3240]">{item.name}</p>
                  <p className="text-sm text-[#5a6675]">{item.plan}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#2a3240]">{item.date}</p>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Check-in Modal */}
        {showCheckIn && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <GlassCard className="w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-[#1e2a3a]">Member Check-in</h3>
                <button
                  onClick={() => setShowCheckIn(false)}
                  className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center hover:bg-white/60 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b95a5]" />
                  <input
                    type="text"
                    placeholder="Search by name or member ID..."
                    className="w-full pl-12 pr-4 py-3 rounded-xl glass-input text-[#2a3240] placeholder-[#8b95a5]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="text-center py-8">
                  <QrCode className="w-24 h-24 mx-auto text-[#6b9080] mb-4" />
                  <p className="text-[#5a6675]">Scan member QR code</p>
                </div>
                <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6b9080] to-[#4ecdc4] text-white font-semibold">
                  Manual Check-in
                </button>
              </div>
            </GlassCard>
          </div>
        )}

        {/* Registration Modal */}
        {showRegister && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <GlassCard className="w-full max-w-2xl p-6 my-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-[#1e2a3a]">New Member Registration</h3>
                <button
                  onClick={() => setShowRegister(false)}
                  className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center hover:bg-white/60 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#2a3240] mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl glass-input text-[#2a3240] placeholder-[#8b95a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2a3240] mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl glass-input text-[#2a3240] placeholder-[#8b95a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2a3240] mb-2">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl glass-input text-[#2a3240] placeholder-[#8b95a5]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2a3240] mb-2">Membership Plan</label>
                    <select className="w-full px-4 py-3 rounded-xl glass-input text-[#2a3240]">
                      <option>Starter - $49/month</option>
                      <option>Pro - $99/month</option>
                      <option>Elite - $149/month</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowRegister(false)}
                    className="flex-1 py-3 rounded-xl backdrop-blur-xl bg-white/40 border border-white/20 text-[#2a3240] hover:bg-white/50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#6b9080] to-[#4ecdc4] text-white font-semibold"
                  >
                    Register Member
                  </button>
                </div>
              </form>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}