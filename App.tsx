
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  MapPin, 
  Calendar, 
  Award, 
  History, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Leaf, 
  Bell, 
  Search, 
  ChevronRight,
  TrendingUp,
  Trash2,
  Users,
  PieChart as PieIcon,
  ShieldCheck,
  BookOpen
} from 'lucide-react';

import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import CenterLocator from './pages/CenterLocator';
import SchedulePickup from './pages/SchedulePickup';
import Rewards from './pages/Rewards';
import RecyclingHistory from './pages/RecyclingHistory';
import AdminPanel from './pages/AdminPanel';
import AwarenessBlog from './pages/AwarenessBlog';
import AuthPage from './pages/AuthPage';

import { User } from './types';

// Simple Mock Auth Context
const INITIAL_USER: User = {
  id: 'u1',
  name: 'Rahul Kumar',
  email: 'rahul@example.com',
  role: 'CITIZEN',
  ecoPoints: 450,
  totalRecycledKg: 12.5,
  avatar: 'https://picsum.photos/seed/rahul/200'
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // For demo: simulation of persistent login
  useEffect(() => {
    const saved = localStorage.getItem('ew_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('ew_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ew_user');
  };

  // Fixed: Made children optional to resolve TS error "Property 'children' is missing in type '{}' but required in type '{ children: React.ReactNode; }'"
  // when using Layout in ternary expressions inside Route elements.
  const Layout = ({ children }: { children?: React.ReactNode }) => {
    const location = useLocation();
    
    // Hide sidebar on landing and auth pages
    const isPublicPage = location.pathname === '/' || location.pathname === '/login';
    
    if (isPublicPage) return <>{children}</>;

    const navItems = [
      { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
      { path: '/locator', label: 'Find Centers', icon: <MapPin size={20} /> },
      { path: '/schedule', label: 'Schedule Pickup', icon: <Calendar size={20} /> },
      { path: '/rewards', label: 'Rewards', icon: <Award size={20} /> },
      { path: '/history', label: 'My Activity', icon: <History size={20} /> },
      { path: '/blog', label: 'Awareness', icon: <BookOpen size={20} /> },
    ];

    if (user?.role === 'ADMIN') {
      navItems.push({ path: '/admin', label: 'Admin Panel', icon: <ShieldCheck size={20} /> });
    }

    return (
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full">
            <div className="p-6 flex items-center gap-2">
              <div className="bg-green-600 p-2 rounded-lg text-white">
                <Leaf size={24} />
              </div>
              <span className="font-bold text-xl text-gray-800 tracking-tight">EcoCollect</span>
            </div>

            <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all
                    ${location.pathname === item.path 
                      ? 'bg-green-50 text-green-700 font-medium' 
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}
                  `}
                >
                  {item.icon}
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center gap-3 px-3 py-3 mb-4 rounded-xl bg-gray-50">
                <img src={user?.avatar} alt="User" className="w-10 h-10 rounded-full border border-green-200" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{user?.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                </div>
              </div>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
            <button 
              className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>
            
            <div className="hidden lg:flex items-center gap-2 text-sm text-gray-400">
              <span>Home</span>
              <ChevronRight size={14} />
              <span className="text-gray-700 capitalize">{location.pathname.replace('/', '') || 'Dashboard'}</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1.5 w-64">
                <Search size={16} className="text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="bg-transparent border-none focus:ring-0 text-sm w-full ml-2"
                />
              </div>
              <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
            </div>
          </header>

          {/* Content Area */}
          <main className="flex-1 overflow-y-auto p-4 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    );
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" /> : <AuthPage onLogin={handleLogin} />} 
        />
        
        <Route path="/dashboard" element={
          user ? <Layout><Dashboard user={user} /></Layout> : <Navigate to="/login" />
        } />
        
        <Route path="/locator" element={
          user ? <Layout><CenterLocator /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/schedule" element={
          user ? <Layout><SchedulePickup user={user} /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/rewards" element={
          user ? <Layout><Rewards user={user} /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/history" element={
          user ? <Layout><RecyclingHistory user={user} /></Layout> : <Navigate to="/login" />
        } />

        <Route path="/admin" element={
          user?.role === 'ADMIN' ? <Layout><AdminPanel /></Layout> : <Navigate to="/dashboard" />
        } />

        <Route path="/blog" element={
          user ? <Layout><AwarenessBlog /></Layout> : <Navigate to="/login" />
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
