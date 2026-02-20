import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { 
  ArrowLeft, QrCode, Search, UserCheck, Clock, 
  CheckCircle, AlertCircle, User, Calendar
} from 'lucide-react';

interface CheckIn {
  id: string;
  memberName: string;
  memberId: string;
  membershipType: string;
  checkInTime: string;
  checkOutTime?: string;
  status: 'Active' | 'Expired' | 'Warning';
}

export function CheckInPage() {
  const navigate = useNavigate();
  const [scanMode, setScanMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [todayCheckIns, setTodayCheckIns] = useState<CheckIn[]>([
    {
      id: '1',
      memberName: 'John Davis',
      memberId: 'M001',
      membershipType: 'Premium',
      checkInTime: '06:15 AM',
      status: 'Active'
    },
    {
      id: '2',
      memberName: 'Sarah Williams',
      memberId: 'M002',
      membershipType: 'Standard',
      checkInTime: '07:30 AM',
      checkOutTime: '09:00 AM',
      status: 'Active'
    },
    {
      id: '3',
      memberName: 'Emily Chen',
      memberId: 'M004',
      membershipType: 'Premium',
      checkInTime: '08:45 AM',
      status: 'Active'
    },
    {
      id: '4',
      memberName: 'Michael Brown',
      memberId: 'M003',
      membershipType: 'Basic',
      checkInTime: '09:15 AM',
      status: 'Warning'
    }
  ]);

  const members = [
    { id: 'M001', name: 'John Davis', type: 'Premium', expiry: '2025-01-15', status: 'Active' },
    { id: 'M002', name: 'Sarah Williams', type: 'Standard', expiry: '2024-08-10', status: 'Active' },
    { id: 'M003', name: 'Michael Brown', type: 'Basic', expiry: '2024-02-20', status: 'Warning' },
    { id: 'M004', name: 'Emily Chen', type: 'Premium', expiry: '2025-03-01', status: 'Active' },
    { id: 'M005', name: 'David Martinez', type: 'Standard', expiry: '2024-01-15', status: 'Expired' }
  ];

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-[#10b981]';
      case 'Warning': return 'text-[#f59e0b]';
      case 'Expired': return 'text-[#ef4444]';
      default: return 'text-[#94a3b8]';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active': return <CheckCircle className="w-5 h-5" />;
      case 'Warning': return <AlertCircle className="w-5 h-5" />;
      case 'Expired': return <AlertCircle className="w-5 h-5" />;
      default: return null;
    }
  };

  const getMembershipColor = (type: string) => {
    switch (type) {
      case 'Premium': return 'bg-[#7c3aed] text-white';
      case 'Standard': return 'bg-[#06b6d4] text-white';
      case 'Basic': return 'bg-[#059669] text-white';
      default: return 'bg-[#94a3b8] text-white';
    }
  };

  const handleCheckIn = (memberId: string, memberName: string, memberType: string, status: string) => {
    if (status === 'Expired') {
      alert('Cannot check in: Membership has expired. Please renew membership.');
      return;
    }

    const newCheckIn: CheckIn = {
      id: (todayCheckIns.length + 1).toString(),
      memberName,
      memberId,
      membershipType: memberType,
      checkInTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: status as 'Active' | 'Warning'
    };

    setTodayCheckIns([newCheckIn, ...todayCheckIns]);
    alert(`${memberName} checked in successfully!`);
    setSearchTerm('');
  };

  const handleScanQR = () => {
    setScanMode(true);
    // Simulate QR scan after 2 seconds
    setTimeout(() => {
      const randomMember = members[Math.floor(Math.random() * members.length)];
      handleCheckIn(randomMember.id, randomMember.name, randomMember.type, randomMember.status);
      setScanMode(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/receptionist')}
            className="mb-4 flex items-center gap-2 text-[#475569] hover:text-[#0c4a6e] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2">Member Check-In</h1>
              <p className="text-[#475569]">Scan QR codes or search members manually</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#475569]">Today's Check-ins</p>
              <p className="text-4xl font-bold text-[#0c4a6e]">{todayCheckIns.length}</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Check-in Methods */}
          <div className="lg:col-span-1 space-y-6">
            {/* QR Scanner */}
            <GlassCard className="p-6">
              <h2 className="text-xl font-bold text-[#0f172a] mb-4">QR Code Scanner</h2>
              <div
                className={`aspect-square rounded-2xl border-4 border-dashed flex items-center justify-center cursor-pointer transition-all ${
                  scanMode
                    ? 'border-[#10b981] bg-[#10b981]/10 animate-pulse'
                    : 'border-[#0c4a6e] bg-white/40 hover:bg-white/50'
                }`}
                onClick={handleScanQR}
              >
                {scanMode ? (
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 relative">
                      <div className="absolute inset-0 border-4 border-[#10b981] border-t-transparent rounded-full animate-spin"></div>
                      <QrCode className="w-full h-full text-[#10b981] p-4" />
                    </div>
                    <p className="font-semibold text-[#10b981]">Scanning...</p>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <QrCode className="w-24 h-24 mx-auto mb-4 text-[#0c4a6e]" />
                    <p className="font-semibold text-[#0f172a] mb-2">Tap to Scan QR Code</p>
                    <p className="text-sm text-[#475569]">Place member QR code in frame</p>
                  </div>
                )}
              </div>
              <button
                onClick={handleScanQR}
                disabled={scanMode}
                className="w-full mt-4 py-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {scanMode ? 'Scanning...' : 'Start Scanner'}
              </button>
            </GlassCard>

            {/* Quick Stats */}
            <GlassCard className="p-6">
              <h3 className="font-semibold text-[#0f172a] mb-4">Today's Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#475569]">Current Occupancy</span>
                  <span className="font-bold text-[#0c4a6e]">
                    {todayCheckIns.filter(c => !c.checkOutTime).length}/50
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#475569]">Peak Hour</span>
                  <span className="font-bold text-[#7c3aed]">07:00 AM</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#475569]">Avg Duration</span>
                  <span className="font-bold text-[#059669]">1.5 hrs</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Manual Search & Check-in */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search */}
            <GlassCard className="p-6">
              <h2 className="text-xl font-bold text-[#0f172a] mb-4">Manual Check-In</h2>
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder="Search by name or member ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full backdrop-blur-xl bg-white/60 border border-white/30 text-[#0f172a] placeholder-[#94a3b8] focus:outline-none focus:border-[#0c4a6e]"
                />
              </div>

              {searchTerm && (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-4 rounded-xl bg-white/40 hover:bg-white/50 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white font-bold">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-semibold text-[#0f172a]">{member.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-xs text-[#475569]">{member.id}</span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getMembershipColor(member.type)}`}>
                                {member.type}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`flex items-center gap-1 mb-2 justify-end ${getStatusColor(member.status)}`}>
                            {getStatusIcon(member.status)}
                            <span className="text-sm font-semibold">{member.status}</span>
                          </div>
                          <p className="text-xs text-[#475569] mb-2">Exp: {member.expiry}</p>
                          <button
                            onClick={() => handleCheckIn(member.id, member.name, member.type, member.status)}
                            disabled={member.status === 'Expired'}
                            className="px-4 py-2 rounded-full bg-[#10b981] text-white hover:bg-[#059669] transition-all text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                          >
                            <UserCheck className="w-4 h-4" />
                            Check In
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>

            {/* Recent Check-ins */}
            <GlassCard className="p-6">
              <h2 className="text-xl font-bold text-[#0f172a] mb-4">Recent Check-Ins</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {todayCheckIns.map((checkIn) => (
                  <div
                    key={checkIn.id}
                    className="p-4 rounded-xl bg-white/40 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0c4a6e] to-[#059669] flex items-center justify-center text-white text-sm font-bold">
                        {checkIn.memberName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-[#0f172a]">{checkIn.memberName}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#475569]">{checkIn.memberId}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getMembershipColor(checkIn.membershipType)}`}>
                            {checkIn.membershipType}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-sm text-[#475569] mb-1">
                        <Clock className="w-4 h-4" />
                        <span>In: {checkIn.checkInTime}</span>
                      </div>
                      {checkIn.checkOutTime && (
                        <div className="flex items-center gap-2 text-sm text-[#475569]">
                          <Clock className="w-4 h-4" />
                          <span>Out: {checkIn.checkOutTime}</span>
                        </div>
                      )}
                      {!checkIn.checkOutTime && (
                        <span className="inline-block px-3 py-1 rounded-full bg-[#10b981] text-white text-xs font-semibold">
                          Active
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
