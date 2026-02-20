import { ReactNode } from 'react';

interface GlassCardProps {
  children?: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = '', hover = false, ...props }: GlassCardProps) {
  return (
    <div
      className={`
        backdrop-blur-xl bg-white/25 
        border border-white/20 
        rounded-[20px] 
        shadow-[0_8px_32px_0_rgba(0,0,0,0.05)]
        ${hover ? 'transition-all duration-300 hover:bg-white/30 hover:shadow-[0_12px_40px_0_rgba(0,0,0,0.08)] hover:-translate-y-1' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
