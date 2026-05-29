import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  ArrowLeft, Mail, Phone, Building, Briefcase, 
  MessageSquare, Send, Trash2, Edit3 
} from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [noteText, setNoteText] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const statuses = ['New', 'Contacted', 'Qualified', 'Converted', 'Closed'];

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const { data } = await axios.get(`/api/leads/${id}`);
        setLead(data);
      } catch (error) {
        toast.error('Lead not found');
        navigate('/dashboard/leads');
      } finally {
        setLoading(false);
      }
    };
    fetchLead();
  }, [id, navigate]);

  const handleStatusChange = async (newStatus) => {
    try {
      const { data } = await axios.put(`/api/leads/${id}`, { status: newStatus });
      setLead(data);
      toast.success(`Status updated to ${newStatus}`);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    
    setIsAddingNote(true);
    try {
      const { data } = await axios.post(`/api/leads/${id}/notes`, { text: noteText });
      setLead(data.lead);
      setNoteText('');
      toast.success('Note added');
    } catch (error) {
      toast.error('Failed to add note');
    } finally {
      setIsAddingNote(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    
    setIsDeleting(true);
    try {
      await axios.delete(`/api/leads/${id}`);
      toast.success('Lead deleted');
      navigate('/dashboard/leads');
    } catch (error) {
      toast.error('Failed to delete lead');
      setIsDeleting(false);
    }
  };

  const mockSendEmail = () => {
    toast.success('Mock email sent successfully!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <div className="w-10 h-10 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!lead) return null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            to="/dashboard/leads"
            className="p-2 rounded-lg bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700 transition-colors"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              {lead.name}
              <span className={`badge ${
                lead.status === 'Converted' ? 'bg-green-500/10 text-green-500' :
                lead.status === 'New' ? 'bg-blue-500/10 text-blue-500' :
                'bg-gray-500/10 text-gray-400'
              }`}>
                {lead.status}
              </span>
            </h2>
            <p className="text-sm text-gray-400">Lead added on {new Date(lead.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button onClick={mockSendEmail} className="btn-secondary flex items-center gap-2">
            <Mail size={16} />
            <span className="hidden sm:inline">Send Email</span>
          </button>
          <button 
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card space-y-6">
            <h3 className="text-lg font-semibold text-white border-b border-dark-700 pb-3">
              Contact Information
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-300">
                <Mail size={18} className="text-primary-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">Email</p>
                  <p>{lead.email}</p>
                </div>
              </div>
              
              {lead.phone && (
                <div className="flex items-start gap-3 text-gray-300">
                  <Phone size={18} className="text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">Phone</p>
                    <p>{lead.phone}</p>
                  </div>
                </div>
              )}
              
              {lead.company && (
                <div className="flex items-start gap-3 text-gray-300">
                  <Building size={18} className="text-primary-500 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">Company</p>
                    <p>{lead.company}</p>
                  </div>
                </div>
              )}
              
              <div className="flex items-start gap-3 text-gray-300">
                <Briefcase size={18} className="text-primary-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">Source</p>
                  <p>{lead.source}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card space-y-4">
            <h3 className="text-lg font-semibold text-white border-b border-dark-700 pb-3">
              Status Management
            </h3>
            <div className="space-y-2">
              <label className="block text-sm text-gray-400">Current Status</label>
              <select
                value={lead.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="input-field"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Right Column - Notes & Message */}
        <div className="lg:col-span-2 space-y-6">
          {lead.message && (
            <div className="card bg-gradient-to-br from-dark-800 to-dark-900 border-primary-500/20">
              <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                <MessageSquare size={18} className="text-primary-500" />
                Initial Message
              </h3>
              <p className="text-gray-300 whitespace-pre-wrap bg-dark-900/50 p-4 rounded-lg border border-dark-700/50">
                {lead.message}
              </p>
            </div>
          )}

          <div className="card flex-1">
            <h3 className="text-lg font-semibold text-white border-b border-dark-700 pb-3 mb-6">
              Activity & Notes
            </h3>
            
            {/* Add Note Form */}
            <form onSubmit={handleAddNote} className="mb-8 relative">
              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add a follow-up note..."
                className="input-field min-h-[100px] resize-y pb-12"
              />
              <button
                type="submit"
                disabled={isAddingNote || !noteText.trim()}
                className="absolute bottom-3 right-3 btn-primary py-1.5 px-3 text-sm flex items-center gap-2"
              >
                {isAddingNote ? 'Saving...' : (
                  <>
                    <Send size={14} />
                    Post Note
                  </>
                )}
              </button>
            </form>

            {/* Notes Timeline */}
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-dark-700 before:to-transparent">
              {lead.notes && lead.notes.length > 0 ? (
                [...lead.notes].reverse().map((note, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={note._id} 
                    className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-dark-700 bg-dark-800 text-primary-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <Edit3 size={16} />
                    </div>
                    
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-dark-700 bg-dark-800/50 shadow-md">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-primary-500 bg-primary-500/10 px-2 py-0.5 rounded">Note</span>
                        <time className="text-xs text-gray-500 font-medium">
                          {new Date(note.date).toLocaleString()}
                        </time>
                      </div>
                      <p className="text-sm text-gray-300">{note.text}</p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No notes or activity yet.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetails;
