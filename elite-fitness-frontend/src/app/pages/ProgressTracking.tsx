import { Link } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { StatCard } from '../components/StatCard';
import { TrendingUp, Target, Calendar, Award } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export function ProgressTracking() {
  const weightData = [
    { month: 'Jan', weight: 185 },
    { month: 'Feb', weight: 183 },
    { month: 'Mar', weight: 180 },
    { month: 'Apr', weight: 178 },
    { month: 'May', weight: 175 },
    { month: 'Jun', weight: 173 },
  ];

  const strengthData = [
    { exercise: 'Bench Press', current: 90, goal: 100 },
    { exercise: 'Squat', current: 85, goal: 100 },
    { exercise: 'Deadlift', current: 88, goal: 100 },
    { exercise: 'OHP', current: 70, goal: 100 },
    { exercise: 'Pull-ups', current: 80, goal: 100 },
  ];

  const bodyMetrics = [
    { month: 'Jan', bf: 22, muscle: 68 },
    { month: 'Feb', bf: 21, muscle: 69 },
    { month: 'Mar', bf: 20, muscle: 70 },
    { month: 'Apr', bf: 19, muscle: 71 },
    { month: 'May', bf: 18, muscle: 72 },
    { month: 'Jun', bf: 17, muscle: 73 },
  ];

  const achievements = [
    { title: '30 Day Streak', icon: '🔥', unlocked: true, date: 'Unlocked May 15' },
    { title: '100 Workouts', icon: '💪', unlocked: true, date: 'Unlocked Jun 3' },
    { title: 'Early Bird', icon: '🌅', unlocked: true, date: 'Unlocked Apr 22' },
    { title: 'Iron Warrior', icon: '⚔️', unlocked: false, date: '50 strength workouts to go' },
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#1e2a3a] mb-2">Progress Tracking</h1>
              <p className="text-[#5a6675]">Monitor your fitness journey</p>
            </div>
            <Link to="/member" className="px-6 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
              Dashboard
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Weight Lost"
            value="12 lbs"
            change="Since January"
            icon={TrendingUp}
            trend="up"
          />
          <StatCard
            title="Body Fat %"
            value="17%"
            change="-5% since start"
            icon={Target}
            trend="up"
          />
          <StatCard
            title="Total Workouts"
            value="127"
            change="This year"
            icon={Calendar}
            trend="up"
          />
          <StatCard
            title="Achievements"
            value="12"
            change="3 this month"
            icon={Award}
            trend="up"
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Weight Progress */}
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Weight Progress</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weightData}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6b9080" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6b9080" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                <XAxis dataKey="month" stroke="#8b95a5" />
                <YAxis stroke="#8b95a5" domain={[170, 190]} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(255, 255, 255, 0.95)', 
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => `${value} lbs`}
                />
                <Area 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#6b9080" 
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorWeight)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Strength Progress */}
          <GlassCard className="p-6">
            <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Strength Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={strengthData}>
                <PolarGrid stroke="rgba(0,0,0,0.1)" />
                <PolarAngleAxis dataKey="exercise" stroke="#5a6675" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#8b95a5" />
                <Radar 
                  name="Current" 
                  dataKey="current" 
                  stroke="#6b9080" 
                  fill="#6b9080" 
                  fillOpacity={0.3} 
                  strokeWidth={2}
                />
                <Radar 
                  name="Goal" 
                  dataKey="goal" 
                  stroke="#4ecdc4" 
                  fill="#4ecdc4" 
                  fillOpacity={0.1} 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </GlassCard>
        </div>

        {/* Body Composition */}
        <GlassCard className="p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Body Composition</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bodyMetrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" stroke="#8b95a5" />
              <YAxis stroke="#8b95a5" />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(255, 255, 255, 0.95)', 
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
                formatter={(value) => `${value}%`}
              />
              <Line 
                type="monotone" 
                dataKey="bf" 
                stroke="#d4a373" 
                strokeWidth={3}
                name="Body Fat %"
                dot={{ fill: '#d4a373', r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="muscle" 
                stroke="#6b9080" 
                strokeWidth={3}
                name="Muscle Mass %"
                dot={{ fill: '#6b9080', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Achievements */}
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-[#1e2a3a] mb-6">Achievements</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className={`p-6 rounded-xl text-center transition-all ${
                  achievement.unlocked
                    ? 'bg-[#6b9080]/20 border-2 border-[#6b9080]'
                    : 'bg-white/20 border-2 border-white/20 opacity-60'
                }`}
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h3 className="font-semibold text-[#2a3240] mb-2">{achievement.title}</h3>
                <p className="text-xs text-[#5a6675]">{achievement.date}</p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Personal Records */}
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <GlassCard className="p-6">
            <h3 className="text-sm text-[#5a6675] mb-2">Longest Streak</h3>
            <p className="text-3xl font-bold text-[#1e2a3a] mb-1">45 days</p>
            <p className="text-xs text-[#8b95a5]">Current: 12 days</p>
          </GlassCard>
          <GlassCard className="p-6">
            <h3 className="text-sm text-[#5a6675] mb-2">Total Distance</h3>
            <p className="text-3xl font-bold text-[#1e2a3a] mb-1">287 mi</p>
            <p className="text-xs text-[#8b95a5]">Running & cardio</p>
          </GlassCard>
          <GlassCard className="p-6">
            <h3 className="text-sm text-[#5a6675] mb-2">Calories Burned</h3>
            <p className="text-3xl font-bold text-[#1e2a3a] mb-1">45,230</p>
            <p className="text-xs text-[#8b95a5]">Last 6 months</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
