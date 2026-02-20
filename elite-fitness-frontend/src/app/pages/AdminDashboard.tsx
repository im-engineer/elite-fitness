import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUsers } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { Navbar } from '../components/Navbar';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  UserPlus, 
  Calendar 
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

// Define type for activity items
interface ActivityItem {
  type: 'new-member' | 'renewal' | 'class';
  name: string;
  action: string;
  time: string;
}

// Helper function to get icon based on activity type (type-safe)
const getActivityIcon = (type: ActivityItem['type']) => {
  switch (type) {
    case 'new-member':
      return <UserPlus className="w-5 h-5 text-[#6b9080]" />;
    case 'renewal':
      return <TrendingUp className="w-5 h-5 text-[#4ecdc4]" />;
    case 'class':
      return <Calendar className="w-5 h-5 text-[#d4a373]" />;
    default:
      return null; // fallback (should never happen due to type)
  }
};

export function AdminDashboard() {
  const { user } = useAuth();
  const [showUserManagement, setShowUserManagement] = useState(false);
  const [stats, setStats] = useState({
    memberCount: 0,
    trainerCount: 0
  });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const membersData = await getUsers(1, 1, 'member');
        const trainersData = await getUsers(1, 1, 'trainer');
        setStats({
          memberCount: membersData.total,
          trainerCount: trainersData.total
        });
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      }
    };
    fetchCounts();
  }, []);

  const revenueData = [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 61000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 67000 },
  ];

  const membershipData = [
    { name: 'Starter', value: 145, color: '#6b9080' },
    { name: 'Pro', value: 89, color: '#4ecdc4' },
    { name: 'Elite', value: 42, color: '#d4a373' },
  ];

  const recentActivity: ActivityItem[] = [
    { type: 'new-member', name: 'Jordan Smith', action: 'joined Pro plan', time: '5 min ago' },
    { type: 'renewal', name: 'Emily Davis', action: 'renewed Elite plan', time: '1 hour ago' },
    { type: 'class', name: 'HIIT Training', action: 'fully booked', time: '2 hours ago' },
    { type: 'new-member', name: 'Michael Brown', action: 'joined Starter plan', time: '3 hours ago' },
  ];

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Navbar */}
        <Navbar title={undefined} />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-20 md:mt-24">
          <StatCard
            title="Total Members"
            value={stats.memberCount.toString()}
            change="+12% this month"
            icon={Users}
            trend="up"
          />
          <StatCard
            title="Monthly Revenue"
            value="$67,000"
            change="+8% from last month"
            icon={DollarSign}
            trend="up"
          />
          <StatCard
            title="Active Trainers"
            value={stats.trainerCount.toString()}
            change="All certified"
            icon={Activity}
            trend="neutral"
          />
          <StatCard
            title="Retention Rate"
            value="92%"
            change="+3% improvement"
            icon={TrendingUp}
            trend="up"
          />
        </div>

        {/* Revenue & Membership Charts */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <GlassCard className="lg:col-span-2 p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Revenue Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6b9080" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6b9080" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" stroke="#8b95a5" />
                <YAxis stroke="#8b95a5" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                  formatter={(value) => `$${value.toLocaleString()}`}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#6b9080"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Membership Distribution */}
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Memberships</h2>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={membershipData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {membershipData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {membershipData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-[#5a6675]">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium text-[#2a3240]">{item.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-white/30">
                  <div className="w-10 h-10 rounded-xl bg-white/40 flex items-center justify-center flex-shrink-0">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#2a3240]">{activity.name}</p>
                    <p className="text-sm text-[#5a6675]">{activity.action}</p>
                  </div>
                  <span className="text-xs text-[#8b95a5]">{activity.time}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Quick Stats / Performance Metrics */}
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Performance Metrics</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-[#5a6675]">Class Attendance</span>
                  <span className="text-sm font-medium text-[#2a3240]">87%</span>
                </div>
                <div className="h-3 rounded-full bg-white/40 overflow-hidden">
                  <div className="h-full bg-[#6b9080] rounded-full" style={{ width: '87%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-[#5a6675]">Equipment Utilization</span>
                  <span className="text-sm font-medium text-[#2a3240]">74%</span>
                </div>
                <div className="h-3 rounded-full bg-white/40 overflow-hidden">
                  <div className="h-full bg-[#4ecdc4] rounded-full" style={{ width: '74%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-[#5a6675]">Member Satisfaction</span>
                  <span className="text-sm font-medium text-[#2a3240]">94%</span>
                </div>
                <div className="h-3 rounded-full bg-white/40 overflow-hidden">
                  <div className="h-full bg-[#d4a373] rounded-full" style={{ width: '94%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-[#5a6675]">Trainer Availability</span>
                  <span className="text-sm font-medium text-[#2a3240]">92%</span>
                </div>
                <div className="h-3 rounded-full bg-white/40 overflow-hidden">
                  <div className="h-full bg-[#6b9080] rounded-full" style={{ width: '92%' }} />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Management Actions */}
        <div className="grid md:grid-cols-4 gap-4 mt-8">
          <Link to="/admin/members">
            <GlassCard className="p-6 text-center cursor-pointer hover:scale-105 transition-transform" hover>
              <Users className="w-8 h-8 mx-auto mb-3 text-[#059669]" />
              <h3 className="font-semibold text-[#0f172a]">Members</h3>
            </GlassCard>
          </Link>
          <Link to="/admin/trainers">
            <GlassCard className="p-6 text-center cursor-pointer hover:scale-105 transition-transform" hover>
              <Activity className="w-8 h-8 mx-auto mb-3 text-[#7c3aed]" />
              <h3 className="font-semibold text-[#0f172a]">Trainers</h3>
            </GlassCard>
          </Link>
          <Link to="/admin/schedule">
            <GlassCard className="p-6 text-center cursor-pointer hover:scale-105 transition-transform" hover>
              <Calendar className="w-8 h-8 mx-auto mb-3 text-[#f97316]" />
              <h3 className="font-semibold text-[#0f172a]">Schedule</h3>
            </GlassCard>
          </Link>
          <Link to="/admin/billing">
            <GlassCard className="p-6 text-center cursor-pointer hover:scale-105 transition-transform" hover>
              <DollarSign className="w-8 h-8 mx-auto mb-3 text-[#10b981]" />
              <h3 className="font-semibold text-[#0f172a]">Billing</h3>
            </GlassCard>
          </Link>
        </div>
      </div>
    </div>
  );
}