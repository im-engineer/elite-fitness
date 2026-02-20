// src/app/components/TrainerModals.tsx
import { User } from '../api/interface';
import { Modal } from './Modal';
import { Mail, Phone, Calendar, User as UserIcon, Award, Users, Trash2, Send } from 'lucide-react';

// View Trainer Modal
export function ViewTrainerModal({ isOpen, onClose, trainer }: { isOpen: boolean, onClose: () => void, trainer: User | null }) {
  if (!trainer) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Trainer Details" borderColor="#06b6d4">
      <div className="space-y-4 text-[#0f172a]">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white text-3xl font-bold">
            {trainer.fullName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{trainer.fullName}</h2>
            <p className="text-sm text-[#475569]">ID: {trainer._id.slice(-6)}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <div className="flex items-center gap-3"><Mail className="w-5 h-5 text-[#475569]" /><span>{trainer.email}</span></div>
          <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-[#475569]" /><span>{trainer.contact || 'N/A'}</span></div>
          <div className="flex items-center gap-3"><Calendar className="w-5 h-5 text-[#475569]" /><span>Joined: {trainer.createdAt ? new Date(trainer.createdAt).toLocaleDateString() : 'N/A'}</span></div>
          <div className="flex items-center gap-3"><UserIcon className="w-5 h-5 text-[#475569]" /><span>Role: {trainer.role}</span></div>
          <div className="flex items-center gap-3"><Award className="w-5 h-5 text-[#475569]" /><span>Experience: {trainer.experience || 'N/A'}</span></div>
          <div className="flex items-center gap-3"><Users className="w-5 h-5 text-[#475569]" /><span>Active Clients: {trainer.activeClients || 0}</span></div>
        </div>
        <div className="pt-2">
            <p className="text-sm font-semibold text-[#475569] mb-2">Specializations:</p>
            <div className="flex flex-wrap gap-2">
                {(trainer.specialization || []).map(spec => <span key={spec} className="px-3 py-1 text-xs rounded-full bg-white/70">{spec}</span>)}
            </div>
        </div>
      </div>
    </Modal>
  );
}

// Add/Edit Trainer Modal
export function AddEditTrainerModal({ isOpen, onClose, trainer, onSave }: { isOpen: boolean, onClose: () => void, trainer: User | null, onSave: (data: any) => void }) {
  const isEditMode = !!trainer;
  const title = isEditMode ? 'Edit Trainer' : 'Add New Trainer';
  const borderColor = isEditMode ? '#7c3aed' : '#0c4a6e';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    onSave(data);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} borderColor={borderColor}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-1">Full Name</label>
            <input name="fullName" defaultValue={trainer?.fullName} className="w-full px-4 py-2 rounded-lg bg-white/60 border border-white/30" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-1">Email</label>
            <input type="email" name="email" defaultValue={trainer?.email} className="w-full px-4 py-2 rounded-lg bg-white/60 border border-white/30" required />
          </div>
        </div>
        {/* ... other fields like specialization, experience etc. ... */}
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={onClose} className="px-6 py-2 rounded-full backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60">Cancel</button>
          <button type="submit" className="px-6 py-2 rounded-full text-white" style={{ backgroundColor: borderColor }}>Save</button>
        </div>
      </form>
    </Modal>
  );
}

// Archive/Delete Trainer Modal
export function ArchiveTrainerModal({ isOpen, onClose, trainer, onArchive, onDelete }: { isOpen: boolean, onClose: () => void, trainer: User | null, onArchive: () => void, onDelete: () => void }) {
  if (!trainer) return null;
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Archive Trainer" borderColor="#ef4444">
      <div className="text-center">
        <p className="text-lg text-[#0f172a] mb-2">Are you sure you want to archive <span className="font-bold">{trainer.fullName}</span>?</p>
        <p className="text-sm text-[#475569] mb-6">This will mark the trainer as inactive.</p>
        <div className="flex justify-center gap-4">
          <button onClick={onClose} className="px-6 py-2 rounded-full backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60">Cancel</button>
          <button onClick={onArchive} className="px-6 py-2 rounded-full bg-[#f59e0b] text-white">Archive Trainer</button>
        </div>
        <div className="mt-8 border-t border-white/20 pt-6">
           <p className="text-sm text-[#ef4444] mb-4">Permanently deleting a trainer cannot be undone.</p>
           <button onClick={onDelete} className="px-6 py-2 rounded-full bg-[#ef4444] text-white flex items-center gap-2 mx-auto">
             <Trash2 className="w-4 h-4" />
             Permanently Delete
           </button>
        </div>
      </div>
    </Modal>
  );
}

// Message Trainer Modal
export function MessageTrainerModal({ isOpen, onClose, trainer }: { isOpen: boolean, onClose: () => void, trainer: User | null }) {
    if (!trainer) return null;
    return (
      <Modal isOpen={isOpen} onClose={onClose} title={`Message ${trainer.fullName}`} borderColor="#059669">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#475569] mb-1">Message</label>
            <textarea rows={5} placeholder={`Type your message to ${trainer.fullName}...`} className="w-full p-4 rounded-lg bg-white/60 border border-white/30"></textarea>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-6 py-2 rounded-full backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60">Cancel</button>
            <button type="submit" className="px-6 py-2 rounded-full bg-[#059669] text-white flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </div>
        </form>
      </Modal>
    );
  }