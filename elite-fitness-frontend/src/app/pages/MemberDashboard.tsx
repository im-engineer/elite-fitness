import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers } from '../api/authApi';
import { User } from '../api/interface'; // <-- use User type here
import { GlassCard } from '../components/GlassCard';
import { 
  Users, Search, Filter, Edit, Archive, Eye, 
  Check, X, ArrowLeft, UserPlus, Download, Mail
} from 'lucide-react';
import { 
  ViewMemberModal, 
  AddEditMemberModal, 
  ArchiveMemberModal, 
  MessageMemberModal 
} from '../components/MemberModals';

export function MemberDashboard() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [members, setMembers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState<User | null>(null);

  // Modal states
  const [isViewModalOpen, setViewModalOpen] = useState(false);
  const [isAddEditModalOpen, setAddEditModalOpen] = useState(false);
  const [isArchiveModalOpen, setArchiveModalOpen] = useState(false);
  const [isMessageModalOpen, setMessageModalOpen] = useState(false);

  const handleOpenModal = (modalSetter: (isOpen: boolean) => void, member: User | null) => {
    setSelectedMember(member);
    modalSetter(true);
  };

  const handleCloseModals = () => {
    setSelectedMember(null);
    setViewModalOpen(false);
    setAddEditModalOpen(false);
    setArchiveModalOpen(false);
    setMessageModalOpen(false);
  };

  useEffect(() => {
    const fetchMembers = async () => {
      try {
        setLoading(true);
        const response = await getUsers(1, 100, 'member');
        setMembers(response.users || []);
      } catch (error) {
        console.error('Failed to fetch members:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMembers();
  }, []);

  const filteredMembers = members.filter(member => {
    const matchesSearch = 
      member.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filterStatus === 'all' || 
      member.status?.toLowerCase() === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-[#10b981] text-white';
      case 'inactive': return 'bg-[#f59e0b] text-white';
      case 'suspended': return 'bg-[#ef4444] text-white';
      default: return 'bg-[#94a3b8] text-white';
    }
  };

  const getMembershipColor = (type?: string) => {
    switch (type?.toLowerCase()) {
      case 'premium': return 'bg-[#7c3aed] text-white';
      case 'standard': return 'bg-[#06b6d4] text-white';
      case 'basic': return 'bg-[#059669] text-white';
      default: return 'bg-[#94a3b8] text-white';
    }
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
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2">Members Management</h1>
              <p className="text-[#475569]">Manage all gym members and their memberships</p>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-3 rounded-full backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60 transition-all flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button
                onClick={() => handleOpenModal(setAddEditModalOpen, null)}
                className="px-6 py-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all flex items-center gap-2"
              >
                <UserPlus className="w-4 h-4" />
                Add User
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Total Members</p>
                <p className="text-3xl font-bold text-[#0c4a6e]">{members.length}</p>
              </div>
              <Users className="w-10 h-10 text-[#0c4a6e]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Active</p>
                <p className="text-3xl font-bold text-[#10b981]">
                  {members.filter(m => m.status === 'active').length}
                </p>
              </div>
              <Check className="w-10 h-10 text-[#10b981]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Inactive</p>
                <p className="text-3xl font-bold text-[#f59e0b]">
                  {members.filter(m => m.status === 'inactive').length}
                </p>
              </div>
              <X className="w-10 h-10 text-[#f59e0b]" />
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569]">Suspended</p>
                <p className="text-3xl font-bold text-[#ef4444]">
                  {members.filter(m => m.status === 'suspended').length}
                </p>
              </div>
              <Archive className="w-10 h-10 text-[#ef4444]" />
            </div>
          </GlassCard>
        </div>

        {/* Search and Filters */}
        <GlassCard className="p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
              <input
                type="text"
                placeholder="Search members by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] placeholder-[#94a3b8] focus:outline-none focus:border-[#0c4a6e] transition-all"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-6 py-3 rounded-full transition-all ${
                  filterStatus === 'all'
                    ? 'bg-[#0c4a6e] text-white'
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('active')}
                className={`px-6 py-3 rounded-full transition-all ${
                  filterStatus === 'active'
                    ? 'bg-[#10b981] text-white'
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => setFilterStatus('inactive')}
                className={`px-6 py-3 rounded-full transition-all ${
                  filterStatus === 'inactive'
                    ? 'bg-[#f59e0b] text-white'
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                Inactive
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Members Table */}
        <GlassCard className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-white/40 border-b border-white/30">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0f172a]">User</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0f172a]">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0f172a]">Membership</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0f172a]">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0f172a]">Trainer</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0f172a]">Last Visit</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-[#0f172a]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/20">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-[#475569]">
                      Loading members...
                    </td>
                  </tr>
                ) : filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-[#475569]">
                      No members found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <tr key={member._id} className="hover:bg-white/30 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-[#0f172a]">{member.fullName}</p>
                          <p className="text-sm text-[#475569]">ID: {member._id.slice(-6)}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm text-[#0f172a]">{member.email}</p>
                          <p className="text-sm text-[#475569]">{member.contact || 'N/A'}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getMembershipColor(member.membership)}`}>
                          {member.membership || 'N/A'}
                        </span>
                        <p className="text-xs text-[#475569] mt-1">
                          Joined: {member.createdAt ? new Date(member.createdAt).toLocaleDateString() : 'N/A'}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(member.status)}`}>
                          {member.status || 'Active'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-[#0f172a]">{member.trainerName || 'Unassigned'}</p>
                        {member.trainerEmail && (
                          <p className="text-xs text-[#475569]">{member.trainerEmail}</p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-[#475569]">
                          {member.lastVisit || 'Never'}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleOpenModal(setViewModalOpen, member)}
                            className="p-2 rounded-lg bg-[#06b6d4] text-white hover:bg-[#0891b2] transition-all"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenModal(setAddEditModalOpen, member)}
                            className="p-2 rounded-lg bg-[#7c3aed] text-white hover:bg-[#6d28d9] transition-all"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenModal(setMessageModalOpen, member)}
                            className="p-2 rounded-lg bg-[#059669] text-white hover:bg-[#047857] transition-all"
                            title="Send Email"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleOpenModal(setArchiveModalOpen, member)}
                            className="p-2 rounded-lg bg-[#ef4444] text-white hover:bg-[#dc2626] transition-all"
                            title="Archive"
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* Modals */}
        <ViewMemberModal 
          isOpen={isViewModalOpen}
          onClose={handleCloseModals}
          member={selectedMember}
        />
        <AddEditMemberModal 
          isOpen={isAddEditModalOpen}
          onClose={handleCloseModals}
          member={selectedMember}
          onSave={(data) => { 
            console.log('Saving member:', data); 
            handleCloseModals(); 
          }}
        />
        <ArchiveMemberModal
          isOpen={isArchiveModalOpen}
          onClose={handleCloseModals}
          member={selectedMember}
          onArchive={() => { 
            console.log('Archiving:', selectedMember?._id); 
            handleCloseModals(); 
          }}
          onDelete={() => { 
            console.log('Deleting:', selectedMember?._id); 
            handleCloseModals(); 
          }}
        />
        <MessageMemberModal 
          isOpen={isMessageModalOpen} 
          onClose={handleCloseModals} 
          member={selectedMember} 
        />
      </div>
    </div>
  );
}