import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  Users, UserCheck, UserPlus, 
  TrendingUp, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const StatCard = ({ title, value, icon: Icon, color, bgGradient, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
    className={`card relative overflow-hidden group border-none ${bgGradient}`}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full blur-2xl opacity-40 transition-transform duration-700 group-hover:scale-150 group-hover:opacity-60 ${color}`} />
    
    <div className="relative z-10 flex justify-between items-start">
      <div>
        <p className="text-white/80 text-sm font-medium mb-1 tracking-wide uppercase">{title}</p>
        <h3 className="text-4xl font-bold text-white tracking-tight drop-shadow-md">{value}</h3>
      </div>
      <div className={`p-3.5 rounded-2xl bg-white/20 backdrop-blur-md shadow-lg border border-white/20 text-white transform group-hover:rotate-12 transition-transform duration-300`}>
        <Icon size={26} strokeWidth={2.5} />
      </div>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const { data } = await axios.get('/api/leads/analytics');
        setAnalytics(data);
      } catch (error) {
        toast.error('Failed to load analytics');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-10 h-10 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Dashboard Overview</h2>
          <p className="text-gray-400 text-sm">Track your lead conversion metrics</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Leads" 
          value={analytics?.totalLeads || 0} 
          icon={Users} 
          color="bg-blue-400"
          bgGradient="bg-gradient-to-br from-blue-600 to-indigo-800"
          delay={0.1}
        />
        <StatCard 
          title="New Leads" 
          value={analytics?.newLeads || 0} 
          icon={UserPlus} 
          color="bg-amber-400"
          bgGradient="bg-gradient-to-br from-amber-500 to-orange-700"
          delay={0.2}
        />
        <StatCard 
          title="Converted" 
          value={analytics?.convertedLeads || 0} 
          icon={UserCheck} 
          color="bg-emerald-400"
          bgGradient="bg-gradient-to-br from-emerald-500 to-teal-800"
          delay={0.3}
        />
        <StatCard 
          title="Conversion Rate" 
          value={`${analytics?.conversionRate || 0}%`} 
          icon={TrendingUp} 
          color="bg-fuchsia-400"
          bgGradient="bg-gradient-to-br from-fuchsia-600 to-purple-800"
          delay={0.4}
        />
      </div>

      {/* Recent Leads Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="card mt-8"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-white">Recent Leads</h3>
          <Link 
            to="/dashboard/leads" 
            className="text-sm font-medium text-primary-500 hover:text-primary-400 flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="text-gray-400 border-b border-dark-700">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Source</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-700/50">
              {analytics?.recentLeads?.length > 0 ? (
                analytics.recentLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-dark-800/50 transition-colors">
                    <td className="py-4 text-white font-medium">{lead.name}</td>
                    <td className="py-4 text-gray-300">{lead.email}</td>
                    <td className="py-4 text-gray-400">{lead.source}</td>
                    <td className="py-4">
                      <span className={`badge ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-4 text-gray-400">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-gray-500">
                    No leads found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
