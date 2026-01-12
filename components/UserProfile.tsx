
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface UserProfileProps {
  user: User;
}

const UserProfile: React.FC<UserProfileProps> = ({ user }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [resendingId, setResendingId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleResend = (ticketId: string) => {
    setResendingId(ticketId);
    setTimeout(() => setResendingId(null), 2000);
  };

  const mockTickets = [
    {
      id: 'TIX-AF82X1',
      event: 'Global Tech Summit SF 2024',
      date: 'Oct 15, 2024',
      location: 'San Francisco, USA',
      hash: '7a8b9c2d1e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
      img: 'https://picsum.photos/seed/ev1/400/400',
      dispatch: { email: true, whatsapp: true }
    },
    {
      id: 'TIX-KL99P4',
      event: 'Afrobeat Music Festival',
      date: 'Dec 22, 2024',
      location: 'Lagos, Nigeria',
      hash: 'f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0',
      img: 'https://picsum.photos/seed/music/400/400',
      dispatch: { email: true, whatsapp: false }
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-16 text-center md:text-left">
        <div className="relative">
          <div className="w-28 h-28 rounded-3xl bg-indigo-600 flex items-center justify-center text-white text-5xl font-black shadow-2xl">
            {user.name[0]}
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center text-white text-[10px]">
            <i className="fa-solid fa-check"></i>
          </div>
        </div>
        <div className="flex-grow">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-2">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">{user.name}</h1>
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-[0.2em] border border-indigo-100 w-fit mx-auto md:mx-0">Verified Attendee</span>
          </div>
          <p className="text-slate-500 font-medium mb-4">{user.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
              <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Vault Status</p>
              <p className="text-xs font-bold text-slate-700">Synchronized</p>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
              <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Total Assets</p>
              <p className="text-xs font-bold text-slate-700">{mockTickets.length} Active Tickets</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
            <i className="fa-solid fa-vault text-indigo-600"></i>
            Digital Vault
          </h2>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Multi-Channel Delivery Active</span>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          {mockTickets.map((ticket) => (
            <div key={ticket.id} className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row relative group hover:border-indigo-200 hover:shadow-2xl transition-all duration-500">
              {/* Security Watermark */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.02] flex items-center justify-center select-none rotate-12">
                 <span className="text-8xl font-black uppercase whitespace-nowrap">GLOBALEVENTIX SECURE DISPATCH</span>
              </div>

              {/* Event Visual */}
              <div className="w-full md:w-56 h-48 md:h-auto relative">
                <img src={ticket.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[8px] font-black text-white/70 uppercase tracking-widest mb-1">Gate Identity</p>
                  <p className="text-[10px] text-white font-mono flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    {time}
                  </p>
                </div>
              </div>
              
              {/* Ticket Details */}
              <div className="p-8 flex-grow flex flex-col md:flex-row justify-between gap-8 relative z-10">
                <div className="flex-grow">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="bg-blue-50 text-blue-600 text-[9px] font-black px-2 py-1 rounded-lg border border-blue-100 flex items-center gap-1.5">
                      <i className="fa-solid fa-envelope"></i> EMAIL OK
                    </span>
                    <span className={`text-[9px] font-black px-2 py-1 rounded-lg border flex items-center gap-1.5 ${ticket.dispatch.whatsapp ? 'bg-green-50 text-green-600 border-green-100' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                      <i className="fa-brands fa-whatsapp"></i> {ticket.dispatch.whatsapp ? 'WHATSAPP OK' : 'WHATSAPP PENDING'}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                    {ticket.event}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-6">
                    <span className="flex items-center gap-2 font-medium">
                      <i className="fa-solid fa-calendar-check text-indigo-400"></i> {ticket.date}
                    </span>
                  </div>
                  
                  <div className="bg-slate-50/50 p-3 rounded-xl border border-slate-100 mb-6">
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-2 tracking-widest">SHA-256 Authority Signature</p>
                    <p className="font-mono text-[9px] text-slate-500 break-all leading-tight opacity-70">
                      {ticket.hash}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleResend(ticket.id)}
                      disabled={resendingId === ticket.id}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center gap-2 disabled:opacity-50 uppercase tracking-widest"
                    >
                      {resendingId === ticket.id ? <i className="fa-solid fa-circle-notch animate-spin"></i> : <i className="fa-solid fa-tower-broadcast"></i>}
                      {resendingId === ticket.id ? 'Broadcasting...' : 'Re-Dispatch Multi-Channel'}
                    </button>
                  </div>
                </div>
                
                {/* QR Section */}
                <div className="flex flex-col items-center justify-center gap-3 md:border-l md:border-slate-100 md:pl-8">
                  <div className="bg-white p-5 rounded-3xl border-2 border-slate-900 shadow-xl relative overflow-hidden group-hover:border-indigo-600 transition-all">
                    <i className="fa-solid fa-qrcode text-6xl text-slate-900"></i>
                    <div className="absolute inset-0 bg-indigo-600/5 animate-pulse pointer-events-none"></div>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1">Gate QR</p>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-tighter">Unique Signature</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 p-8 bg-indigo-900 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
          <i className="fa-brands fa-whatsapp text-9xl"></i>
        </div>
        <div className="relative z-10 max-w-2xl">
          <h4 className="text-xl font-black mb-4 flex items-center gap-3">
            <i className="fa-solid fa-circle-info text-indigo-300"></i>
            Multi-Channel Delivery Info
          </h4>
          <p className="text-sm text-indigo-100/80 leading-relaxed mb-6">
            GlobalEventix ensures your tickets are always accessible. We use redundant delivery nodes to push your secure PDFs and cryptographic hashes to your preferred communication channels simultaneously.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <h5 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-2">WhatsApp Protocol</h5>
              <p className="text-xs text-indigo-100/70">Instant message with QR code image and PDF attachment for quick gate access.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <h5 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-2">Email Persistence</h5>
              <p className="text-xs text-indigo-100/70">Formal confirmation with full receipt and SHA-256 verification details.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
