
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface AdminDashboardProps { user: User; }

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'users' | 'security' | 'financials'>('overview');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Admin Sidebar */}
      <aside className="w-full lg:w-72 bg-white border-r border-slate-200 p-6 space-y-8 flex-shrink-0">
        <div>
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6">System Control</h2>
          <nav className="space-y-1">
            {[
              { id: 'overview', icon: 'fa-chart-pie', label: 'Global Overview' },
              { id: 'approvals', icon: 'fa-clipboard-check', label: 'Event Approvals', badge: '3' },
              { id: 'users', icon: 'fa-users-gear', label: 'User Directory' },
              { id: 'financials', icon: 'fa-wallet', label: 'Selcom Gateway' },
              { id: 'security', icon: 'fa-shield-halved', label: 'Security & Anti-Fraud' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id ? 'bg-slate-900 text-white shadow-lg shadow-slate-200 font-bold' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <i className={`fa-solid ${item.icon} w-5`}></i>
                  <span className="text-sm">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${activeTab === item.id ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-600 font-black'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-8 border-t border-slate-100">
          <div className="bg-indigo-600 rounded-2xl p-4 text-white">
            <p className="text-[10px] font-bold text-indigo-200 uppercase mb-2">Node Status</p>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span className="text-xs font-mono">cluster-tz-dar-01</span>
            </div>
            <div className="w-full bg-indigo-700 h-1.5 rounded-full overflow-hidden mb-2">
              <div className="bg-white w-2/3 h-full"></div>
            </div>
            <p className="text-[10px] text-indigo-100 font-medium">Memory Usage: 64%</p>
          </div>
        </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-grow p-8 lg:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-slate-500">Master Console &bull; {user.name}</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-grow md:flex-grow-0 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all">Export Logs</button>
            <button className="flex-grow md:flex-grow-0 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-md">Deploy Patch</button>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Revenue', val: 'TZS 4.8B', icon: 'fa-sack-dollar', color: 'bg-emerald-50 text-emerald-600', trend: '+12.5%' },
                { label: 'Active Users', val: '124.5k', icon: 'fa-user-check', color: 'bg-blue-50 text-blue-600', trend: '+4.2%' },
                { label: 'Fraud Alerts', val: '12', icon: 'fa-shield-virus', color: 'bg-rose-50 text-rose-600', trend: '-18%' },
                { label: 'Selcom Uptime', val: '99.98%', icon: 'fa-bolt', color: 'bg-amber-50 text-amber-600', trend: 'STABLE' }
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center mb-4 text-xl`}>
                    <i className={`fa-solid ${stat.icon}`}></i>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                      <h3 className="text-2xl font-black text-slate-900">{stat.val}</h3>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-500'}`}>
                      {stat.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl border border-slate-200 p-8">
                <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center justify-between">
                  <span>Transaction Volume (24h)</span>
                  <i className="fa-solid fa-chart-line text-slate-300"></i>
                </h3>
                <div className="h-64 flex items-end justify-between gap-2">
                  {[40, 70, 45, 90, 65, 85, 55, 100, 75, 45, 60, 80].map((h, i) => (
                    <div key={i} className="flex-grow bg-slate-50 rounded-t-lg relative group">
                      <div 
                        className="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-t-lg transition-all group-hover:bg-indigo-600" 
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                  <span>00:00</span>
                  <span>06:00</span>
                  <span>12:00</span>
                  <span>18:00</span>
                  <span>23:59</span>
                </div>
              </div>

              <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <i className="fa-solid fa-earth-africa text-9xl"></i>
                </div>
                <h3 className="text-lg font-black mb-6 relative z-10">Regional Performance</h3>
                <div className="space-y-6 relative z-10">
                  {[
                    { country: 'Tanzania', sales: '64%', color: 'bg-emerald-500' },
                    { country: 'Kenya', sales: '18%', color: 'bg-blue-500' },
                    { country: 'Nigeria', sales: '12%', color: 'bg-indigo-500' },
                    { country: 'Other', sales: '6%', color: 'bg-slate-500' }
                  ].map((region, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-widest">
                        <span>{region.country}</span>
                        <span>{region.sales}</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className={`h-full ${region.color}`} style={{ width: region.sales }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'approvals' && (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-black text-slate-900">Pending Review (3)</h3>
              <div className="flex gap-2">
                <button className="text-xs font-bold text-indigo-600">Mark all as approved</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <tr>
                    <th className="px-8 py-4">Event Identity</th>
                    <th className="px-8 py-4">Creator / Organizer</th>
                    <th className="px-8 py-4">Projected Revenue</th>
                    <th className="px-8 py-4 text-right">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { title: 'Zanzibar Beach Party', org: 'Island Vibes', price: 'TZS 50k', img: 'https://picsum.photos/seed/zanz/100/100', risk: 'LOW' },
                    { title: 'Dar Es Salaam Tech Expo', org: 'Silicon Dar', price: 'TZS 100k', img: 'https://picsum.photos/seed/dar/100/100', risk: 'LOW' },
                    { title: 'Arusha Safari Marathon', org: 'Peak Sports', price: 'Free', img: 'https://picsum.photos/seed/arusha/100/100', risk: 'MEDIUM' }
                  ].map((ev, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={ev.img} className="w-12 h-12 rounded-2xl object-cover border border-slate-100 shadow-sm" alt="" />
                          <div>
                            <p className="font-bold text-slate-900 leading-none mb-1">{ev.title}</p>
                            <p className="text-[10px] text-slate-400 font-mono">ID: EV-2024-{100 + i}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                           <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[8px] font-bold">
                             {ev.org[0]}
                           </div>
                           <span className="text-sm font-medium text-slate-600">{ev.org}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-black text-slate-900">{ev.price}</p>
                        <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">Verified Creator</p>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black hover:bg-slate-200 transition-all">DENY</button>
                          <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black hover:bg-slate-800 transition-all">APPROVE</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="bg-white rounded-3xl border border-slate-200 p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-black text-slate-900 flex items-center gap-3">
                  <i className="fa-solid fa-shield-virus text-rose-500"></i>
                  Anti-Fraud Config
                </h3>
                <span className="px-2 py-1 bg-rose-50 text-rose-600 text-[10px] font-black rounded uppercase">Active Mode</span>
              </div>
              
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Purchase Rate Limit</label>
                    <span className="text-sm font-mono font-bold text-indigo-600">3 Tickets / Sec</span>
                  </div>
                  <input type="range" className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" defaultValue={30} />
                  <div className="flex justify-between text-[10px] font-bold text-slate-300 mt-3 uppercase">
                    <span>Aggressive</span>
                    <span>Optimized</span>
                    <span>High Capacity</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {[
                    { label: 'QR Cryptographic Salt Rotation', desc: 'Updates every 24 hours automatically', enabled: true },
                    { label: 'Multi-Device Login Prevention', desc: 'Restricts account to 2 concurrent sessions', enabled: false },
                    { label: 'Selcom Velocity Check', desc: 'Flag IPs with >5 failed attempts/hour', enabled: true }
                  ].map((item, i) => (
                    <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between group hover:border-indigo-100 transition-all">
                      <div>
                        <p className="text-sm font-bold text-slate-900 mb-1">{item.label}</p>
                        <p className="text-[10px] text-slate-500">{item.desc}</p>
                      </div>
                      <button className={`w-10 h-5 rounded-full relative transition-colors ${item.enabled ? 'bg-indigo-600' : 'bg-slate-200'}`}>
                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${item.enabled ? 'right-1' : 'left-1'}`}></div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 p-8">
              <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3">
                <i className="fa-solid fa-server text-indigo-500"></i>
                API & Connectivity
              </h3>
              <div className="space-y-5">
                {[
                  { label: 'Gateway Primary IP', val: '102.12.88.4', status: 'Healthy' },
                  { label: 'Selcom Sandbox Mode', val: 'DISABLED', status: 'Live' },
                  { label: 'Auto-Settlement Frequency', val: 'EVERY 4 HOURS', status: 'Synced' }
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-between pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{row.label}</p>
                      <p className="text-sm font-mono font-bold text-slate-700">{row.val}</p>
                    </div>
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                      {row.status}
                    </span>
                  </div>
                ))}
                
                <div className="pt-4">
                  <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-bold hover:border-indigo-300 hover:text-indigo-600 transition-all">
                    Generate New System Access Token
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
           <div className="bg-white rounded-3xl border border-slate-200 p-8 animate-in fade-in duration-500">
              <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                 <div className="relative w-full md:w-96">
                    <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"></i>
                    <input 
                      type="text" 
                      placeholder="Search users by name, email, or device ID..." 
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition-all" 
                    />
                 </div>
                 <div className="flex gap-2 w-full md:w-auto">
                    <select className="flex-grow md:flex-grow-0 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold text-slate-600 focus:outline-none">
                       <option>All Roles</option>
                       <option>Organizers</option>
                       <option>Attendees</option>
                       <option>System Admin</option>
                    </select>
                    <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 transition-colors">
                      <i className="fa-solid fa-sliders"></i>
                    </button>
                 </div>
              </div>
              
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                       <tr>
                          <th className="px-2 py-4">User</th>
                          <th className="px-2 py-4">Identity Verification</th>
                          <th className="px-2 py-4">Activity</th>
                          <th className="px-2 py-4 text-right">Access Control</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                       {[
                          { name: 'Amani Karume', email: 'amani@zanz.tz', role: 'ORGANIZER', status: 'ACTIVE', spend: '$12k', joined: '12 May 2024' },
                          { name: 'Sarah Miller', email: 'sarah@global.com', role: 'ATTENDEE', status: 'ACTIVE', spend: '$450', joined: '18 May 2024' },
                          { name: 'Redacted Account', email: 'bot@proxy.ru', role: 'ATTENDEE', status: 'FLAGGED', spend: '$0', joined: 'Yesterday' },
                       ].map((u, i) => (
                          <tr key={i} className="group">
                             <td className="py-6 px-2">
                                <div className="flex items-center gap-4">
                                   <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                                      {u.name[0]}
                                   </div>
                                   <div>
                                      <p className="font-bold text-slate-900 leading-none mb-1">{u.name}</p>
                                      <p className="text-[11px] text-slate-500 font-mono">{u.email}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="py-6 px-2">
                                <div className="flex flex-col gap-1">
                                  <span className={`text-[10px] font-black px-2 py-1 rounded-full w-fit ${u.role === 'ORGANIZER' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-600'}`}>
                                     {u.role}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">KYC Level 2 Complete</span>
                                </div>
                             </td>
                             <td className="py-6 px-2">
                                <p className="text-xs font-bold text-slate-900">Joined {u.joined}</p>
                                <p className="text-[10px] text-slate-400 font-medium">Vol: {u.spend}</p>
                             </td>
                             <td className="py-6 px-2 text-right">
                                <div className="flex justify-end gap-2">
                                   <button className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${u.status === 'ACTIVE' ? 'text-rose-600 hover:bg-rose-50' : 'bg-emerald-600 text-white'}`}>
                                      {u.status === 'ACTIVE' ? 'SUSPEND' : 'RESTORE'}
                                   </button>
                                   <button className="p-1.5 text-slate-400 hover:text-slate-900"><i className="fa-solid fa-ellipsis-vertical"></i></button>
                                </div>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
