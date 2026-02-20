import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { 
  Calendar, Clock, Users, Plus, ArrowLeft, Filter,
  User, MapPin, ChevronLeft, ChevronRight
} from 'lucide-react';

interface ClassSchedule {
  id: string;
  className: string;
  type: 'Pilates' | 'Yoga' | 'Swimming' | 'Dance' | 'Zumba' | 'HIIT' | 'Strength';
  trainer: string;
  time: string;
  duration: string;
  day: string;
  capacity: number;
  enrolled: number;
  location: string;
  level: string;
}

export function SchedulePage() {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [filterType, setFilterType] = useState('all');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const schedule: ClassSchedule[] = [
    {
      id: '1',
      className: 'Morning Yoga Flow',
      type: 'Yoga',
      trainer: 'Emma Rodriguez',
      time: '07:00 AM',
      duration: '60 min',
      day: 'Monday',
      capacity: 20,
      enrolled: 15,
      location: 'Studio A',
      level: 'All Levels'
    },
    {
      id: '2',
      className: 'HIIT Power Hour',
      type: 'HIIT',
      trainer: 'Marcus Chen',
      time: '09:00 AM',
      duration: '45 min',
      day: 'Monday',
      capacity: 15,
      enrolled: 12,
      location: 'Main Gym',
      level: 'Intermediate'
    },
    {
      id: '3',
      className: 'Aqua Aerobics',
      type: 'Swimming',
      trainer: 'Sarah Johnson',
      time: '10:00 AM',
      duration: '50 min',
      day: 'Monday',
      capacity: 12,
      enrolled: 10,
      location: 'Pool',
      level: 'Beginner'
    },
    {
      id: '4',
      className: 'Pilates Core',
      type: 'Pilates',
      trainer: 'Lisa Anderson',
      time: '12:00 PM',
      duration: '55 min',
      day: 'Monday',
      capacity: 15,
      enrolled: 14,
      location: 'Studio B',
      level: 'All Levels'
    },
    {
      id: '5',
      className: 'Zumba Party',
      type: 'Zumba',
      trainer: 'Carlos Rivera',
      time: '06:00 PM',
      duration: '60 min',
      day: 'Monday',
      capacity: 25,
      enrolled: 22,
      location: 'Studio A',
      level: 'All Levels'
    },
    {
      id: '6',
      className: 'Vinyasa Yoga',
      type: 'Yoga',
      trainer: 'Emma Rodriguez',
      time: '07:30 AM',
      duration: '60 min',
      day: 'Tuesday',
      capacity: 20,
      enrolled: 16,
      location: 'Studio A',
      level: 'Intermediate'
    },
    {
      id: '7',
      className: 'Strength Training',
      type: 'Strength',
      trainer: 'Marcus Chen',
      time: '08:00 AM',
      duration: '60 min',
      day: 'Tuesday',
      capacity: 12,
      enrolled: 9,
      location: 'Weight Room',
      level: 'Advanced'
    },
    {
      id: '8',
      className: 'Lap Swimming',
      type: 'Swimming',
      trainer: 'Sarah Johnson',
      time: '09:00 AM',
      duration: '45 min',
      day: 'Tuesday',
      capacity: 8,
      enrolled: 6,
      location: 'Pool',
      level: 'Intermediate'
    },
    {
      id: '9',
      className: 'Latin Dance Fitness',
      type: 'Dance',
      trainer: 'Carlos Rivera',
      time: '05:30 PM',
      duration: '55 min',
      day: 'Tuesday',
      capacity: 20,
      enrolled: 18,
      location: 'Studio B',
      level: 'Beginner'
    }
  ];

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Pilates': 'bg-[#c084fc] text-white',
      'Yoga': 'bg-[#4ade80] text-white',
      'Swimming': 'bg-[#0ea5e9] text-white',
      'Dance': 'bg-[#fb923c] text-white',
      'Zumba': 'bg-[#f43f5e] text-white',
      'HIIT': 'bg-[#ef4444] text-white',
      'Strength': 'bg-[#0c4a6e] text-white'
    };
    return colors[type] || 'bg-[#94a3b8] text-white';
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'text-[#10b981]';
      case 'Intermediate': return 'text-[#f59e0b]';
      case 'Advanced': return 'text-[#ef4444]';
      default: return 'text-[#475569]';
    }
  };

  const filteredSchedule = schedule.filter(
    item => item.day === selectedDay && (filterType === 'all' || item.type === filterType)
  );

  const currentDayIndex = days.indexOf(selectedDay);
  const nextDay = () => {
    const nextIndex = (currentDayIndex + 1) % days.length;
    setSelectedDay(days[nextIndex]);
  };
  const prevDay = () => {
    const prevIndex = (currentDayIndex - 1 + days.length) % days.length;
    setSelectedDay(days[prevIndex]);
  };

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
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2">Class Schedule</h1>
              <p className="text-[#475569]">Manage all gym classes and schedules</p>
            </div>
            <button className="px-6 py-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add Class
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Total Classes</p>
                <p className="text-3xl font-bold text-[#0c4a6e]">{schedule.length}</p>
              </div>
              <Calendar className="w-10 h-10 text-[#0c4a6e]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Today's Classes</p>
                <p className="text-3xl font-bold text-[#10b981]">
                  {schedule.filter(s => s.day === selectedDay).length}
                </p>
              </div>
              <Clock className="w-10 h-10 text-[#10b981]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Total Capacity</p>
                <p className="text-3xl font-bold text-[#7c3aed]">
                  {schedule.filter(s => s.day === selectedDay).reduce((sum, s) => sum + s.capacity, 0)}
                </p>
              </div>
              <Users className="w-10 h-10 text-[#7c3aed]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Enrolled Today</p>
                <p className="text-3xl font-bold text-[#f59e0b]">
                  {schedule.filter(s => s.day === selectedDay).reduce((sum, s) => sum + s.enrolled, 0)}
                </p>
              </div>
              <Users className="w-10 h-10 text-[#f59e0b]" />
            </div>
          </GlassCard>
        </div>

        {/* Day Navigation */}
        <GlassCard className="p-6 mb-6">
          <div className="flex items-center justify-between">
            <button
              onClick={prevDay}
              className="p-2 rounded-full hover:bg-white/30 transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-[#0c4a6e]" />
            </button>
            <div className="flex gap-2 overflow-x-auto">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-6 py-3 rounded-full transition-all whitespace-nowrap ${
                    selectedDay === day
                      ? 'bg-[#0c4a6e] text-white'
                      : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
            <button
              onClick={nextDay}
              className="p-2 rounded-full hover:bg-white/30 transition-all"
            >
              <ChevronRight className="w-6 h-6 text-[#0c4a6e]" />
            </button>
          </div>
        </GlassCard>

        {/* Class Type Filter */}
        <GlassCard className="p-6 mb-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <Filter className="w-5 h-5 text-[#475569]" />
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                filterType === 'all'
                  ? 'bg-[#0c4a6e] text-white'
                  : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
              }`}
            >
              All Classes
            </button>
            {['Pilates', 'Yoga', 'Swimming', 'Dance', 'Zumba', 'HIIT', 'Strength'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                  filterType === type
                    ? getTypeColor(type)
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Schedule Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSchedule.map((item) => (
            <GlassCard key={item.id} className="p-6 hover:scale-105 transition-transform">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-[#0f172a] text-lg mb-1">{item.className}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(item.type)}`}>
                    {item.type}
                  </span>
                </div>
                <span className={`text-sm font-semibold ${getLevelColor(item.level)}`}>
                  {item.level}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <User className="w-4 h-4" />
                  {item.trainer}
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <Clock className="w-4 h-4" />
                  {item.time} ({item.duration})
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <MapPin className="w-4 h-4" />
                  {item.location}
                </div>
              </div>

              {/* Capacity Bar */}
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-[#475569]">Enrollment</span>
                  <span className="text-sm font-semibold text-[#0f172a]">
                    {item.enrolled}/{item.capacity}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/40 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      (item.enrolled / item.capacity) * 100 > 80
                        ? 'bg-[#ef4444]'
                        : (item.enrolled / item.capacity) * 100 > 50
                        ? 'bg-[#f59e0b]'
                        : 'bg-[#10b981]'
                    }`}
                    style={{ width: `${(item.enrolled / item.capacity) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-full bg-[#06b6d4] text-white hover:bg-[#0891b2] transition-all text-sm font-semibold">
                  View Details
                </button>
                <button className="flex-1 py-2 rounded-full bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-all text-sm font-semibold">
                  Edit
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        {filteredSchedule.length === 0 && (
          <GlassCard className="p-12 text-center">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-[#94a3b8]" />
            <h3 className="text-xl font-semibold text-[#0f172a] mb-2">No Classes Found</h3>
            <p className="text-[#475569]">
              No classes scheduled for {selectedDay}
              {filterType !== 'all' && ` in ${filterType}`}
            </p>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
