import { X } from 'lucide-react';
import { GlassCard } from './GlassCard';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  borderColor?: string;
}

export function Modal({ isOpen, onClose, title, children, borderColor = '#0c4a6e' }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-300">
      <GlassCard 
        className="w-full max-w-2xl p-0 my-8 shadow-2xl animate-in fade-in-90 zoom-in-95"
        style={{ borderTop: `8px solid ${borderColor}` }}
      >
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h3 className="text-2xl font-bold text-[#0f172a]">{title}</h3>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/40 flex items-center justify-center hover:bg-white/60 transition-all"
          >
            <X className="w-5 h-5 text-[#475569]" />
          </button>
        </div>
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </GlassCard>
    </div>
  );
}