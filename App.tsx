
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { User, UserRole } from './types.ts';
import LandingPage from './components/LandingPage.tsx';
import OrganizerDashboard from './components/OrganizerDashboard.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import EventDetails from './components/EventDetails.tsx';
import UserProfile from './components/UserProfile.tsx';
import Scanner from './components/Scanner.tsx';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  
  const login = (role: UserRole) => {
    setUser({
      id: role === UserRole.ADMIN ? 'admin-001' : role === UserRole.ORGANIZER ? 'org-001' : 'user-001',
      name: role === UserRole.ADMIN ? 'System Administrator' : role === UserRole.ORGANIZER ? 'Event Pro' : 'John Attendee',
      email: role === UserRole.ADMIN ? 'admin@globaleventix.com' : 'user@example.com',
      role: role
    });
  };

  const logout = () => setUser(null);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center gap-4">
                <Link to="/" className="text-2xl font-black text-indigo-600 flex items-center gap-2">
                  <i className="fa-solid fa-ticket-simple"></i>
                  <span className="tracking-tighter">GlobalEventix</span>
                </Link>
                {user?.role === UserRole.ADMIN && (
                  <span className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 bg-red-50 text-red-600 text-[10px] font-black rounded-full border border-red-100 uppercase">
                    Admin
                  </span>
                )}
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                <Link to="/" className="text-slate-600 hover:text-indigo-600 font-bold text-sm uppercase tracking-widest">Events</Link>
                {user?.role === UserRole.ORGANIZER && (
                  <Link to="/organizer" className="text-slate-600 hover:text-indigo-600 font-bold text-sm uppercase tracking-widest">Dashboard</Link>
                )}
              </div>

              <div className="flex items-center gap-4">
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link to="/profile" className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-black text-xs">
                        {user.name[0]}
                      </div>
                    </Link>
                    <button onClick={logout} className="text-xs font-black text-slate-400 hover:text-red-500 uppercase">Logout</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button onClick={() => login(UserRole.ATTENDEE)} className="text-xs font-black text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl">Login</button>
                    <button onClick={() => login(UserRole.ORGANIZER)} className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-black hover:bg-indigo-700 shadow-lg shadow-indigo-200">
                      Sell Tickets
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/event/:id" element={<EventDetails user={user} />} />
            <Route path="/organizer" element={<OrganizerDashboard user={user || { id: '0', name: 'Guest', email: '', role: UserRole.ORGANIZER }} />} />
            <Route path="/admin" element={<AdminDashboard user={user || { id: '0', name: 'Admin', email: '', role: UserRole.ADMIN }} />} />
            <Route path="/profile" element={<UserProfile user={user || { id: '0', name: 'User', email: '', role: UserRole.ATTENDEE }} />} />
            <Route path="/scanner" element={<Scanner />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-slate-500 py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-xs font-black uppercase tracking-widest">&copy; 2024 GlobalEventix Secure Protocol</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
