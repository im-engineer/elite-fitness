import { useState } from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { Navbar } from '../components/Navbar';
import { Users, Calendar, TrendingUp, MessageCircle, Star, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function TrainerDashboard() {
  const { user } = useAuth();

  const sessionData = [
    { day: 'Mon', sessions: 8 },
    { day: 'Tue', sessions: 6 },
    { day: 'Wed', sessions: 10 },
    { day: 'Thu', sessions: 7 },
    { day: 'Fri', sessions: 9 },
    { day: 'Sat', sessions: 12 },
    { day: 'Sun', sessions: 5 },
  ];

  const clients = [
    { name: 'Alex Morgan', nextSession: 'Today, 3:00 PM', progress: 85, status: 'on-track' },
    { name: 'Jamie Lee', nextSession: 'Today, 5:00 PM', progress: 92, status: 'excellent' },
    { name: 'Sam Taylor', nextSession: 'Tomorrow, 9:00 AM', progress: 68, status: 'needs-attention' },
    { name: 'Chris Evans', nextSession: 'Tomorrow, 11:00 AM', progress: 78, status: 'on-track' },
  ];

  const upcomingSessions = [
    { client: 'Alex Morgan', time: '3:00 PM', type: 'Strength Training', duration: '60 min' },
    { client: 'Jamie Lee', time: '5:00 PM', type: 'HIIT Session', duration: '45 min' },
    { client: 'Group Class', time: '6:30 PM', type: 'Cardio Bootcamp', duration: '60 min' },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <Navbar title="Trainer Dashboard" />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Active Clients"
            value="24"
            change="+3 this month"
            icon={Users}
            trend="up"
          />
          <StatCard
            title="Sessions Today"
            value="8"
            change="3 completed"
            icon={Calendar}
            trend="neutral"
          />
          <StatCard
            title="Client Satisfaction"
            value="4.9"
            change="★ Average rating"
            icon={Star}
            trend="up"
          />
          <StatCard
            title="This Week"
            value="47"
            change="sessions completed"
            icon={TrendingUp}
            trend="up"
          />
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly Sessions Chart */}
          <GlassCard className="lg:col-span-2 p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Weekly Sessions</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sessionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="day" stroke="#8b95a5" />
                <YAxis stroke="#8b95a5" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar dataKey="sessions" fill="#6b9080" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Today's Schedule */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-[#1e2a3a]">Today's Schedule</h2>
              <Clock className="w-6 h-6 text-[#6b9080]" />
            </div>
            <div className="space-y-3">
              {upcomingSessions.map((session) => (
                <div key={session.client + session.time} className="p-4 rounded-xl bg-white/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-[#2a3240]">{session.time}</span>
                    <span className="text-xs text-[#5a6675]">{session.duration}</span>
                  </div>
                  <p className="text-sm text-[#2a3240] font-medium">{session.client}</p>
                  <p className="text-xs text-[#8b95a5]">{session.type}</p>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full py-3 rounded-full bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
              View Full Schedule
            </button>
          </GlassCard>
        </div>

        {/* Client Progress */}
        <GlassCard className="p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a]">Client Progress</h2>
            <Users className="w-6 h-6 text-[#6b9080]" />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {clients.map((client) => {
              const statusColors:any = {
                'excellent': 'bg-[#6b9080]/20 text-[#6b9080]',
                'on-track': 'bg-[#4ecdc4]/20 text-[#4ecdc4]',
                'needs-attention': 'bg-[#d4a373]/20 text-[#d4a373]',
              };
              
              return (
                <div key={client.name} className="p-4 rounded-xl bg-white/30 hover:bg-white/40 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-[#2a3240]">{client.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[client.status]}`}>
                      {client.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-[#5a6675] mb-3">{client.nextSession}</p>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-xs text-[#8b95a5]">Progress</span>
                      <span className="text-xs font-medium text-[#2a3240]">{client.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/40 overflow-hidden">
                      <div 
                        className="h-full bg-[#6b9080] rounded-full transition-all" 
                        style={{ width: `${client.progress}%` }} 
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Link to="/trainer/messages">
            <GlassCard className="p-6 text-center cursor-pointer" hover>
              <MessageCircle className="w-8 h-8 mx-auto mb-3 text-[#ec4899]" />
              <h3 className="font-semibold text-[#0f172a] mb-1">Messages</h3>
              <p className="text-sm text-[#475569]">3 new messages</p>
            </GlassCard>
          </Link>
          <Link to="/trainer/schedule">
            <GlassCard className="p-6 text-center cursor-pointer" hover>
              <Calendar className="w-8 h-8 mx-auto mb-3 text-[#06b6d4]" />
              <h3 className="font-semibold text-[#0f172a] mb-1">Schedule</h3>
              <p className="text-sm text-[#475569]">Manage availability</p>
            </GlassCard>
          </Link>
          <GlassCard className="p-6 text-center cursor-pointer" hover>
            <TrendingUp className="w-8 h-8 mx-auto mb-3 text-[#f97316]" />
            <h3 className="font-semibold text-[#0f172a] mb-1">Analytics</h3>
            <p className="text-sm text-[#475569]">View performance</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}