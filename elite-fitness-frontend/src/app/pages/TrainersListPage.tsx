import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsers } from '../api/authApi';
import { User } from '../api/interface';
import { GlassCard } from '../components/GlassCard';
import { 
  Users, Search, Edit, Eye, ArrowLeft, UserPlus, 
  Award, Calendar, TrendingUp, Mail, Phone, Archive
} from 'lucide-react';
import { 
  ViewTrainerModal, 
  AddEditTrainerModal, 
  ArchiveTrainerModal, 
  MessageTrainerModal 
} from '../components/TrainerModals';

export function TrainersListPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [trainers, setTrainers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTrainer, setSelectedTrainer] = useState<User | null>(null);

  // Modal states
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isAddEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isArchiveModalOpen, setArchiveModalOpen] = useState(false);
  const [isMessageModalOpen, setMessageModalOpen] = useState(false);

  const handleOpenModal = (modalSetter: (isOpen: boolean) => void, trainer: User | null) => {
    setSelectedTrainer(trainer);
    modalSetter(true);
  };

  const handleCloseModals = () => {
    setSelectedTrainer(null);
    setViewModalOpen(false);
    setAddEditModalOpen(false);
    setArchiveModalOpen(false);
    setMessageModalOpen(false);
  };

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const data = await getUsers(1, 100, 'trainer');
        setTrainers(data.users);
      } catch (error) {
        console.error('Failed to fetch trainers:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  const filteredTrainers = trainers.filter(trainer =>
    trainer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (trainer.specialization || []).some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-[#10b981] text-white';
      case 'on leave': return 'bg-[#f59e0b] text-white';
      case 'inactive': return 'bg-[#ef4444] text-white';
      default: return 'bg-[#94a3b8] text-white';
    }
  };

  const getSpecializationColor = (spec: string) => {
    const colors: Record<string, string> = {
      'HIIT': 'bg-[#ef4444] text-white',
      'Strength Training': 'bg-[#0c4a6e] text-white',
      'Pilates': 'bg-[#c084fc] text-white',
      'Yoga': 'bg-[#4ade80] text-white',
      'Swimming': 'bg-[#0ea5e9] text-white',
      'Dance': 'bg-[#fb923c] text-white',
      'Zumba': 'bg-[#f43f5e] text-white',
      'Meditation': 'bg-[#10b981] text-white',
      'Cardio': 'bg-[#f97316] text-white'
    };
    return colors[spec] || 'bg-[#94a3b8] text-white';
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50">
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
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2">Trainers Management</h1>
              <p className="text-[#475569]">Manage all gym trainers and their schedules</p>
            </div>
            <button
              onClick={() => handleOpenModal(setAddEditModalOpen, null)}
              className="px-6 py-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Add Trainer
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Total Trainers</p>
                <p className="text-3xl font-bold text-[#0c4a6e]">{trainers.length}</p>
              </div>
              <Users className="w-10 h-10 text-[#0c4a6e]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Active Trainers</p>
                <p className="text-3xl font-bold text-[#10b981]">
                  {trainers.filter(t => t.status === 'active').length}
                </p>
              </div>
              <Award className="w-10 h-10 text-[#10b981]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Total Clients</p>
                <p className="text-3xl font-bold text-[#7c3aed]">
                  {trainers.reduce((sum, t) => sum + (t.activeClients || 0), 0)}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-[#7c3aed]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Avg Rating</p>
                <p className="text-3xl font-bold text-[#f59e0b]">
                  {trainers.length > 0 ? (trainers.reduce((sum, t) => sum + (t.rating || 0), 0) / trainers.length).toFixed(1) : '0.0'}
                </p>
              </div>
              <Award className="w-10 h-10 text-[#f59e0b]" />
            </div>
          </GlassCard>
        </div>

        {/* Search */}
        <GlassCard className="p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
            <input
              type="text"
              placeholder="Search trainers by name or specialization..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] placeholder-[#94a3b8] focus:outline-none focus:border-[#0c4a6e] transition-all"
            />
          </div>
        </GlassCard>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-12 text-[#475569]">Loading trainers...</div>
          ) : filteredTrainers.length === 0 ? (
            <div className="col-span-full text-center py-12 text-[#475569]">No trainers found.</div>
          ) : filteredTrainers.map((trainer) => (
            <GlassCard key={trainer._id} className="p-6 hover:scale-105 transition-transform">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white text-2xl font-bold">
                    {trainer.fullName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0f172a] text-lg">{trainer.fullName}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <Award className="w-4 h-4 text-[#f59e0b]" />
                      <span className="text-sm font-semibold text-[#f59e0b]">{trainer.rating || 'N/A'} ★</span>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(trainer.status || 'active')}`}>
                  {trainer.status || 'Active'}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <Mail className="w-4 h-4" />
                  {trainer.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <Phone className="w-4 h-4" />
                  {trainer.contact || 'N/A'}
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <Award className="w-4 h-4" />
                  {trainer.experience || '0 years'} experience
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <Users className="w-4 h-4" />
                  {trainer.activeClients || 0} active clients
                </div>
                <div className="flex items-center gap-2 text-sm text-[#475569]">
                  <Calendar className="w-4 h-4" />
                  {trainer.availability || 'Flexible'}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-[#475569] mb-2">Specializations:</p>
                <div className="flex flex-wrap gap-2">
                  {(trainer.specialization || ['General Fitness']).map((spec) => (
                    <span key={spec} className={`px-2 py-1 rounded-full text-xs font-semibold ${getSpecializationColor(spec)}`}>
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-[#475569] mb-2">Certifications:</p>
                <p className="text-sm text-[#0f172a]">{(trainer.certifications || ['Certified']).join(', ')}</p>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleOpenModal(setViewModalOpen, trainer)}
                  className="flex-1 py-2 rounded-full bg-[#06b6d4] text-white hover:bg-[#0891b2] transition-all text-center text-sm font-semibold"
                >
                  View Details
                </button>
                <button
                  onClick={() => handleOpenModal(setAddEditModalOpen, trainer)}
                  className="flex-1 py-2 rounded-full bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-all text-center text-sm font-semibold"
                >
                  Edit
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Modals */}
        <ViewTrainerModal isOpen={isViewModalOpen} onClose={handleCloseModals} trainer={selectedTrainer} />
        <AddEditTrainerModal isOpen={isAddEditModalOpen} onClose={handleCloseModals} trainer={selectedTrainer} onSave={(data) => { console.log('Saving trainer:', data); handleCloseModals(); }} />
        <ArchiveTrainerModal 
          isOpen={isArchiveModalOpen} 
          onClose={handleCloseModals} 
          trainer={selectedTrainer} 
          onArchive={() => { console.log('Archiving trainer:', selectedTrainer?._id); handleCloseModals(); }}
          onDelete={() => { console.log('Deleting trainer:', selectedTrainer?._id); handleCloseModals(); }}
        />
        <MessageTrainerModal isOpen={isMessageModalOpen} onClose={handleCloseModals} trainer={selectedTrainer} />
      </div>
    </div>
  );
}
