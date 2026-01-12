
import React, { useState } from 'react';
import { User } from '../types';
import { Link, useNavigate } from 'react-router-dom';

interface OrganizerDashboardProps {
  user: User;
}

const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('events');
  const navigate = useNavigate();

  const handleStartScanning = (eventId: string, eventTitle: string) => {
    navigate(`/scanner?eventId=${eventId}&title=${encodeURIComponent(eventTitle)}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col hidden lg:flex">
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold">
              E
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">EventPro Ltd</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Organizer</p>
            </div>
          </div>
        </div>
        <nav className="flex-grow p-4 space-y-1">
          <button onClick={() => setActiveTab('overview')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'overview' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}>
            <i className="fa-solid fa-chart-pie"></i>
            <span>Overview</span>
          </button>
          <button onClick={() => setActiveTab('events')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'events' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}>
            <i className="fa-solid fa-calendar-check"></i>
            <span>My Events</span>
          </button>
          <button onClick={() => setActiveTab('attendees')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'attendees' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}>
            <i className="fa-solid fa-users"></i>
            <span>Attendees</span>
          </button>
          <Link to="/scanner" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-50 transition-all">
            <i className="fa-solid fa-qrcode"></i>
            <span>Universal Scanner</span>
          </Link>
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-slate-500 hover:bg-slate-50'}`}>
            <i className="fa-solid fa-gear"></i>
            <span>Settings</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}</h1>
              <p className="text-slate-500">Manage your events and track performance.</p>
            </div>
            <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2">
              <i className="fa-solid fa-plus"></i>
              Create New Event
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <p className="text-sm font-bold text-slate-400 uppercase mb-2">Total Revenue</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-black text-slate-900">$12,850</h3>
                <span className="text-green-500 font-bold text-sm">+24%</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <p className="text-sm font-bold text-slate-400 uppercase mb-2">Tickets Sold</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-black text-slate-900">482</h3>
                <span className="text-green-500 font-bold text-sm">+8%</span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <p className="text-sm font-bold text-slate-400 uppercase mb-2">Avg. Rating</p>
              <div className="flex items-end justify-between">
                <h3 className="text-3xl font-black text-slate-900">4.9</h3>
                <div className="flex text-amber-400">
                  <i className="fa-solid fa-star"></i>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-slate-900">Recent Events</h3>
              <div className="flex gap-2">
                <input type="text" placeholder="Filter..." className="text-sm px-3 py-1 border border-slate-200 rounded-lg outline-none" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3">Event Name</th>
                    <th className="px-6 py-3">Date</th>
                    <th className="px-6 py-3">Sales</th>
                    <th className="px-6 py-3">Revenue</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-slate-100">
                  {[
                    { id: 'ev1', title: 'Tech Summit SF', date: 'Oct 15, 2024', sold: 145, cap: 200, rev: '$8,700', img: 'https://picsum.photos/seed/ev1/100/100' },
                    { id: 'ev2', title: 'React Global Meetup', date: 'Nov 02, 2024', sold: 88, cap: 100, rev: '$4,400', img: 'https://picsum.photos/seed/ev2/100/100' }
                  ].map((ev) => (
                    <tr key={ev.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-indigo-100 overflow-hidden">
                            <img src={ev.img} alt="" />
                          </div>
                          <span className="font-bold text-slate-900">{ev.title}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500">{ev.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-slate-700">{ev.sold} / {ev.cap}</span>
                          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600" style={{ width: `${(ev.sold/ev.cap)*100}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">{ev.rev}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-[10px] font-bold">ACTIVE</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end items-center gap-2">
                          <button 
                            onClick={() => handleStartScanning(ev.id, ev.title)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-600 hover:text-white transition-all"
                          >
                            <i className="fa-solid fa-qrcode"></i>
                            Scan Tickets
                          </button>
                          <button className="text-slate-400 hover:text-slate-900 p-2"><i className="fa-solid fa-ellipsis-vertical"></i></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
