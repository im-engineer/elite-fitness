import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassCard } from '../components/GlassCard';
import { 
  DollarSign, TrendingUp, Calendar, ArrowLeft, 
  Download, Search, Filter, CheckCircle, XCircle, Clock
} from 'lucide-react';

interface Invoice {
  id: string;
  memberName: string;
  memberId: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
  paidDate?: string;
  invoiceDate: string;
  description: string;
  method?: string;
}

export function BillingPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const invoices: Invoice[] = [
    {
      id: 'INV-001',
      memberName: 'John Davis',
      memberId: '1',
      amount: 299.99,
      status: 'Paid',
      dueDate: '2024-01-15',
      paidDate: '2024-01-10',
      invoiceDate: '2024-01-01',
      description: 'Premium Membership - January 2024',
      method: 'Credit Card'
    },
    {
      id: 'INV-002',
      memberName: 'Sarah Williams',
      memberId: '2',
      amount: 149.99,
      status: 'Pending',
      dueDate: '2024-02-15',
      invoiceDate: '2024-02-01',
      description: 'Standard Membership - February 2024'
    },
    {
      id: 'INV-003',
      memberName: 'Michael Brown',
      memberId: '3',
      amount: 99.99,
      status: 'Overdue',
      dueDate: '2024-01-20',
      invoiceDate: '2024-01-01',
      description: 'Basic Membership - January 2024'
    },
    {
      id: 'INV-004',
      memberName: 'Emily Chen',
      memberId: '4',
      amount: 299.99,
      status: 'Paid',
      dueDate: '2024-01-18',
      paidDate: '2024-01-15',
      invoiceDate: '2024-01-03',
      description: 'Premium Membership + PT Sessions',
      method: 'Bank Transfer'
    },
    {
      id: 'INV-005',
      memberName: 'David Martinez',
      memberId: '5',
      amount: 149.99,
      status: 'Pending',
      dueDate: '2024-02-10',
      invoiceDate: '2024-01-25',
      description: 'Standard Membership - February 2024'
    }
  ];

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = invoice.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || invoice.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.amount, 0);
  const pendingAmount = invoices.filter(i => i.status === 'Pending').reduce((sum, i) => sum + i.amount, 0);
  const overdueAmount = invoices.filter(i => i.status === 'Overdue').reduce((sum, i) => sum + i.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-[#10b981] text-white';
      case 'Pending': return 'bg-[#f59e0b] text-white';
      case 'Overdue': return 'bg-[#ef4444] text-white';
      default: return 'bg-[#94a3b8] text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Paid': return <CheckCircle className="w-5 h-5" />;
      case 'Pending': return <Clock className="w-5 h-5" />;
      case 'Overdue': return <XCircle className="w-5 h-5" />;
      default: return null;
    }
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
              <h1 className="text-4xl font-bold text-[#0f172a] mb-2">Billing & Invoices</h1>
              <p className="text-[#475569]">Manage payments and financial records</p>
            </div>
            <button className="px-6 py-3 rounded-full bg-[#0c4a6e] text-white hover:bg-[#075985] transition-all flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569] mb-1">Total Revenue</p>
                <p className="text-3xl font-bold text-[#10b981]">${totalRevenue.toFixed(2)}</p>
              </div>
              <DollarSign className="w-12 h-12 text-[#10b981]" />
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569] mb-1">Pending</p>
                <p className="text-3xl font-bold text-[#f59e0b]">${pendingAmount.toFixed(2)}</p>
              </div>
              <Clock className="w-12 h-12 text-[#f59e0b]" />
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569] mb-1">Overdue</p>
                <p className="text-3xl font-bold text-[#ef4444]">${overdueAmount.toFixed(2)}</p>
              </div>
              <XCircle className="w-12 h-12 text-[#ef4444]" />
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#475569] mb-1">This Month</p>
                <p className="text-3xl font-bold text-[#7c3aed]">${(totalRevenue * 0.3).toFixed(2)}</p>
              </div>
              <TrendingUp className="w-12 h-12 text-[#7c3aed]" />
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
                placeholder="Search invoices by member name or invoice ID..."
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
                onClick={() => setFilterStatus('paid')}
                className={`px-6 py-3 rounded-full transition-all ${
                  filterStatus === 'paid'
                    ? 'bg-[#10b981] text-white'
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                Paid
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-6 py-3 rounded-full transition-all ${
                  filterStatus === 'pending'
                    ? 'bg-[#f59e0b] text-white'
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilterStatus('overdue')}
                className={`px-6 py-3 rounded-full transition-all ${
                  filterStatus === 'overdue'
                    ? 'bg-[#ef4444] text-white'
                    : 'backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60'
                }`}
              >
                Overdue
              </button>
            </div>
          </div>
        </GlassCard>

        {/* Invoices Grid */}
        <div className="grid gap-4">
          {filteredInvoices.map((invoice) => (
            <GlassCard key={invoice.id} className="p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="text-xl font-bold text-[#0f172a]">{invoice.id}</h3>
                    <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(invoice.status)}`}>
                      {getStatusIcon(invoice.status)}
                      {invoice.status}
                    </span>
                  </div>
                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-[#475569]">Member</p>
                      <p className="font-semibold text-[#0f172a]">{invoice.memberName}</p>
                      <p className="text-xs text-[#94a3b8]">ID: {invoice.memberId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#475569]">Description</p>
                      <p className="text-sm text-[#0f172a]">{invoice.description}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#475569]">Due Date</p>
                      <p className="text-sm font-semibold text-[#0f172a]">{invoice.dueDate}</p>
                      {invoice.paidDate && (
                        <p className="text-xs text-[#10b981]">Paid: {invoice.paidDate}</p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs text-[#475569]">Amount</p>
                      <p className="text-2xl font-bold text-[#0c4a6e]">${invoice.amount.toFixed(2)}</p>
                      {invoice.method && (
                        <p className="text-xs text-[#475569]">{invoice.method}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 ml-6">
                  <button className="px-4 py-2 rounded-full bg-[#06b6d4] text-white hover:bg-[#0891b2] transition-all text-sm font-semibold whitespace-nowrap">
                    View Invoice
                  </button>
                  {invoice.status !== 'Paid' && (
                    <button className="px-4 py-2 rounded-full bg-[#10b981] text-white hover:bg-[#059669] transition-all text-sm font-semibold whitespace-nowrap">
                      Mark Paid
                    </button>
                  )}
                  <button className="px-4 py-2 rounded-full backdrop-blur-xl bg-white/50 border border-white/30 text-[#0f172a] hover:bg-white/60 transition-all text-sm font-semibold whitespace-nowrap">
                    Download
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
