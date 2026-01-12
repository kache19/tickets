
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ValidationLog } from '../types';

const Scanner: React.FC = () => {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<{status: 'success' | 'error' | 'warning', message: string, code?: string, hash?: string, attendee?: string} | null>(null);
  const [logs, setLogs] = useState<ValidationLog[]>([]);
  const [checkInCount, setCheckInCount] = useState(42);
  const [totalCapacity] = useState(200);
  const navigate = useNavigate();
  const location = useLocation();

  // Extract event context from URL
  const queryParams = new URLSearchParams(location.search);
  const targetEventId = queryParams.get('eventId');
  const targetEventTitle = queryParams.get('title');

  const addLog = (status: 'success' | 'failed' | 'duplicate', ticketId: string) => {
    const newLog: ValidationLog = {
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      status,
      deviceId: 'Scanner-Unit-Alpha',
      ticketId
    };
    setLogs(prev => [newLog, ...prev].slice(0, 8));
  };

  const handleScan = () => {
    if (scanning) return;
    setScanning(true);
    setResult(null);
    
    // Simulate Decryption & Database Lookup
    setTimeout(() => {
      setScanning(false);
      const randomSeed = Math.random();
      const mockHash = `SHA256-${Math.random().toString(36).substring(2, 12).toUpperCase()}`;

      if (targetEventId && randomSeed < 0.1) {
        // ERROR: Ticket is valid but for a DIFFERENT event
        setResult({
          status: 'error',
          message: 'WRONG VENUE',
          code: 'ERR_EVENT_MISMATCH',
          hash: mockHash,
          attendee: 'Access Denied: Ticket belongs to "Zanzibar Music Fest"'
        });
        addLog('failed', 'EVENT-MISMATCH');
      } else if (randomSeed > 0.85) {
        // ERROR: Already scanned
        setResult({
          status: 'warning',
          message: 'REPLAY DETECTED',
          code: 'ERR_ALREADY_SCANNED',
          hash: mockHash,
          attendee: 'Previously checked in at 14:22 PM'
        });
        addLog('duplicate', 'REPLAY-ATTACK');
      } else if (randomSeed < 0.05) {
        // ERROR: Corrupt data
        setResult({
          status: 'error',
          message: 'INVALID SIGNATURE',
          code: 'ERR_CRYPTO_FAIL',
          hash: 'CORRUPT_PAYLOAD'
        });
        addLog('failed', 'CRYPTO-CORRUPT');
      } else {
        // SUCCESS
        const names = ['Sarah M.', 'David O.', 'Amani K.', 'Zainab J.', 'Michael S.'];
        const randomName = names[Math.floor(Math.random() * names.length)];
        setResult({
          status: 'success',
          message: 'ACCESS GRANTED',
          code: 'VERIFIED_OK',
          hash: mockHash,
          attendee: randomName
        });
        setCheckInCount(prev => prev + 1);
        addLog('success', mockHash.substring(0, 10));
      }
    }, 1100);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-start p-4 text-white overflow-hidden transition-colors duration-700 ${targetEventId ? 'bg-indigo-950' : 'bg-slate-950'}`}>
      <div className="max-w-md w-full flex flex-col h-full">
        
        {/* Header Navigation */}
        <div className="flex justify-between items-center py-4 mb-2">
          <button onClick={() => navigate('/organizer')} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full border border-white/10 text-slate-400 hover:text-white transition-all">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Master Node Connected</span>
          </div>
          <button className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-full border border-white/10 text-slate-400">
            <i className="fa-solid fa-bolt"></i>
          </button>
        </div>

        {/* Event Branding / Stats */}
        <div className="mb-6 text-center animate-in fade-in slide-in-from-top-4 duration-500">
          <h2 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em] mb-1">
            {targetEventId ? 'Session Validator' : 'Universal Mode'}
          </h2>
          <h1 className="text-xl font-black text-white truncate px-4">
            {targetEventTitle || 'Public Gate Entry'}
          </h1>
          
          <div className="mt-4 px-6">
            <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2 uppercase">
              <span>Occupancy</span>
              <span>{Math.round((checkInCount / totalCapacity) * 100)}%</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-indigo-500 shadow-[0_0_10px_#6366f1] transition-all duration-1000" 
                style={{ width: `${(checkInCount / totalCapacity) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-center gap-6 mt-3">
              <div>
                <p className="text-[18px] font-black text-white">{checkInCount}</p>
                <p className="text-[8px] font-bold text-slate-500 uppercase">In</p>
              </div>
              <div className="w-px h-6 bg-white/10 mt-2"></div>
              <div>
                <p className="text-[18px] font-black text-slate-400">{totalCapacity - checkInCount}</p>
                <p className="text-[8px] font-bold text-slate-500 uppercase">Remaining</p>
              </div>
            </div>
          </div>
        </div>

        {/* The Viewfinder */}
        <div className="relative flex-grow flex items-center justify-center py-4">
          <div className={`relative w-full aspect-square max-w-[280px] rounded-[3rem] border-2 flex items-center justify-center transition-all duration-500 overflow-hidden shadow-2xl ${
            scanning ? 'border-indigo-500/50 scale-[1.02]' : 'border-white/10'
          }`}>
            {/* Corner Brackets */}
            <div className="absolute top-8 left-8 w-8 h-8 border-t-4 border-l-4 border-white/20 rounded-tl-xl"></div>
            <div className="absolute top-8 right-8 w-8 h-8 border-t-4 border-r-4 border-white/20 rounded-tr-xl"></div>
            <div className="absolute bottom-8 left-8 w-8 h-8 border-b-4 border-l-4 border-white/20 rounded-bl-xl"></div>
            <div className="absolute bottom-8 right-8 w-8 h-8 border-b-4 border-r-4 border-white/20 rounded-br-xl"></div>

            {/* Background "Camera" effect */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
               <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            </div>

            {/* Scan Beam */}
            {scanning && (
              <div className="absolute inset-x-0 h-1 bg-indigo-500/80 shadow-[0_0_20px_#6366f1] z-10 animate-scan-fast"></div>
            )}

            {!result && !scanning && (
               <div className="text-center opacity-30">
                 <i className="fa-solid fa-qrcode text-7xl mb-4 block"></i>
                 <p className="text-[10px] font-black uppercase tracking-widest">Align QR Code</p>
               </div>
            )}

            {/* Result Overlays */}
            {result && (
              <div className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-8 animate-fade-in ${
                result.status === 'success' ? 'bg-emerald-950/95' : 
                result.status === 'warning' ? 'bg-amber-950/95' : 'bg-rose-950/95'
              }`}>
                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-6 shadow-2xl animate-bounce-short ${
                  result.status === 'success' ? 'bg-emerald-500 text-white' : 
                  result.status === 'warning' ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
                }`}>
                  <i className={`fa-solid ${
                    result.status === 'success' ? 'fa-check' : 
                    result.status === 'warning' ? 'fa-triangle-exclamation' : 'fa-xmark'
                  }`}></i>
                </div>
                <h3 className="text-2xl font-black mb-1 text-center leading-tight">{result.message}</h3>
                {result.attendee && <p className="text-sm font-medium mb-4 text-center opacity-80">{result.attendee}</p>}
                
                <div className="bg-black/20 p-3 rounded-xl w-full mb-6">
                   <p className="text-[8px] font-black text-white/40 uppercase mb-1">Fingerprint</p>
                   <p className="text-[9px] font-mono truncate text-white/80">{result.hash}</p>
                </div>

                <button 
                  onClick={() => setResult(null)} 
                  className="w-full bg-white text-slate-900 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-100 transition-all shadow-xl"
                >
                  Confirm & Clear
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="py-6">
          <button 
            onClick={handleScan}
            disabled={scanning || !!result}
            className={`w-full py-5 rounded-[2rem] font-black text-lg transition-all shadow-2xl flex items-center justify-center gap-3 active:scale-95 disabled:opacity-30 ${
              targetEventId ? 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30' : 'bg-white text-slate-900'
            }`}
          >
            {scanning ? (
              <>
                <i className="fa-solid fa-circle-notch animate-spin"></i>
                VERIFYING...
              </>
            ) : (
              <>
                <i className="fa-solid fa-camera"></i>
                INITIATE SCAN
              </>
            )}
          </button>
        </div>

        {/* Footer Logs */}
        <div className="mt-auto bg-white/5 rounded-t-3xl border-x border-t border-white/10 p-5 max-h-48 overflow-y-auto">
          <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-2">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Entry History</h4>
            <span className="text-[10px] font-mono text-indigo-400">SESSION_LIVE</span>
          </div>
          <div className="space-y-3">
            {logs.length === 0 ? (
              <p className="text-center text-slate-600 text-[11px] py-4 italic">No recent activity on this device.</p>
            ) : (
              logs.map((log, i) => (
                <div key={i} className="flex justify-between items-center group">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      log.status === 'success' ? 'bg-emerald-500' : 
                      log.status === 'duplicate' ? 'bg-amber-500' : 'bg-rose-500'
                    }`}></div>
                    <div>
                      <p className="text-[10px] font-mono text-slate-300 leading-none mb-1 group-hover:text-white transition-colors">{log.ticketId}</p>
                      <p className="text-[8px] font-bold text-slate-600 uppercase tracking-tighter">{log.status}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold text-slate-600">{log.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scanMove {
          0% { top: 0%; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan-fast {
          animation: scanMove 1s infinite cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes bounceShort {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-short {
          animation: bounceShort 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Scanner;
