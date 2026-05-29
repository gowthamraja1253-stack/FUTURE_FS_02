import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, Download, Plus, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const LeadList = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const navigate = useNavigate();

  const statuses = ['All', 'New', 'Contacted', 'Qualified', 'Converted', 'Closed'];

  useEffect(() => {
    const fetchLeads = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `/api/leads?page=${page}&search=${search}&status=${statusFilter}`
        );
        setLeads(data.leads);
        setPages(data.pages);
        setTotal(data.total);
      } catch (error) {
        toast.error('Failed to fetch leads');
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchLeads();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [page, search, statusFilter]);

  const handleExportCSV = () => {
    if (leads.length === 0) return toast.error('No leads to export');
    
    const headers = ['Name', 'Email', 'Phone', 'Company', 'Status', 'Source', 'Date'];
    const csvContent = [
      headers.join(','),
      ...leads.map(lead => [
        `"${lead.name}"`,
        `"${lead.email}"`,
        `"${lead.phone || ''}"`,
        `"${lead.company || ''}"`,
        `"${lead.status}"`,
        `"${lead.source}"`,
        `"${new Date(lead.createdAt).toLocaleDateString()}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `leads_export_${new Date().getTime()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Leads exported successfully');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      case 'Contacted': return 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20';
      case 'Qualified': return 'bg-purple-500/10 text-purple-500 border border-purple-500/20';
      case 'Converted': return 'bg-green-500/10 text-green-500 border border-green-500/20';
      case 'Closed': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Lead Management</h2>
          <p className="text-gray-400 text-sm">Manage and track your client leads ({total} total)</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExportCSV}
            className="btn-secondary flex items-center gap-2"
          >
            <Download size={18} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
          <Link to="/" target="_blank" className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            <span className="hidden sm:inline">Add Lead</span>
          </Link>
        </div>
      </div>

      <div className="card space-y-4">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="text"
              placeholder="Search by name, email or company..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-field pl-10"
            />
          </div>
          <div className="flex items-center gap-2 sm:w-64">
            <Filter className="text-gray-500" size={18} />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              className="input-field appearance-none cursor-pointer"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status} Leads</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-dark-700">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-dark-800 border-b border-dark-700">
              <tr className="text-gray-400">
                <th className="px-6 py-4 font-medium">Lead Info</th>
                <th className="px-6 py-4 font-medium">Company</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700/50 bg-dark-800/30">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center">
                    <div className="inline-block w-8 h-8 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin"></div>
                  </td>
                </tr>
              ) : leads.length > 0 ? (
                leads.map((lead, index) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={lead._id} 
                    className="hover:bg-dark-700/30 transition-colors cursor-pointer group"
                    onClick={() => navigate(`/dashboard/leads/${lead._id}`)}
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-white mb-0.5 group-hover:text-primary-400 transition-colors">{lead.name}</div>
                      <div className="text-gray-400 text-xs">{lead.email}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-300">
                      {lead.company || '-'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-dark-600 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/dashboard/leads/${lead._id}`);
                        }}
                      >
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center justify-center">
                      <Search size={40} className="text-dark-600 mb-4" />
                      <p className="text-lg font-medium text-gray-400">No leads found</p>
                      <p className="text-sm">Try adjusting your filters or search query</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-between pt-4 border-t border-dark-700">
            <span className="text-sm text-gray-400">
              Showing page {page} of {pages}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setPage(p => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="p-2 rounded-lg bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadList;
