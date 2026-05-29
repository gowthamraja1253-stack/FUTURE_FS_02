import { useContext, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Menu, Settings } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarItem = ({ icon: Icon, text, to, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden group ${
      active
        ? 'text-white font-semibold'
        : 'text-gray-400 hover:text-white'
    }`}
  >
    {active && (
      <motion.div
        layoutId="active-nav"
        className="absolute inset-0 bg-gradient-to-r from-primary-600/30 to-accent-600/10 border border-primary-500/30 rounded-xl"
        initial={false}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    )}
    <Icon size={20} className={`relative z-10 ${active ? 'text-primary-400' : 'group-hover:text-primary-400 transition-colors'}`} />
    <span className="relative z-10">{text}</span>
  </Link>
);


const Sidebar = ({ user, location, handleLogout }) => (
    <div className="h-full flex flex-col w-64 bg-dark-900 border-r border-dark-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center font-bold text-white shadow-lg shadow-primary-500/20">
          C
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          NexusCRM
        </span>
      </div>

      <div className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
          Main Menu
        </p>
        <SidebarItem
          icon={LayoutDashboard}
          text="Dashboard"
          to="/dashboard"
          active={location.pathname === '/dashboard'}
        />
        <SidebarItem
          icon={Users}
          text="Leads"
          to="/dashboard/leads"
          active={location.pathname.startsWith('/dashboard/leads')}
        />
      </div>

      <div className="p-4 border-t border-dark-800">
        <div className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-dark-800 border border-dark-700">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-gray-400 truncate">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
);

const DashboardLayout = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-dark-900 text-gray-100 overflow-hidden font-sans">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-full">
        <Sidebar user={user} location={location} handleLogout={handleLogout} />
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden"
            >
              <Sidebar user={user} location={location} handleLogout={handleLogout} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-dark-900/80 backdrop-blur-md border-b border-dark-800 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-dark-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold text-white truncate lg:hidden">
              NexusCRM
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-gray-400 hover:text-white hover:bg-dark-800 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-[#0a0f18] p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
