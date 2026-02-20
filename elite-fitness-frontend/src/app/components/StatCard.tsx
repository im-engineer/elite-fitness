import { GlassCard } from './GlassCard';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
}

export function StatCard({ title, value, change, icon: Icon, trend = 'neutral' }: StatCardProps) {
  const trendColors = {
    up: 'text-[#6b9080]',
    down: 'text-[#d65a5a]',
    neutral: 'text-[#8b95a5]',
  };

  return (
    <GlassCard className="p-6" hover>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[#5a6675] mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-[#2a3240] mb-2">{value}</h3>
          {change && (
            <p className={`text-sm font-medium ${trendColors[trend]}`}>{change}</p>
          )}
        </div>
        <div className="p-3 rounded-2xl bg-white/40">
          <Icon className="w-6 h-6 text-[#1e2a3a]" />
        </div>
      </div>
    </GlassCard>
  );
}
