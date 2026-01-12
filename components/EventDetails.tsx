
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User } from '../types';

interface EventDetailsProps {
  user: User | null;
}

interface TicketBundle {
  id: string;
  name: string;
  price: number;
  description: string;
  color: string;
  features: string[];
}

const TICKET_BUNDLES: TicketBundle[] = [
  {
    id: 'reg',
    name: 'Regular',
    price: 199,
    description: 'Standard access to all main stages.',
    color: 'indigo',
    features: ['Main stage access', 'Digital certificate', 'Standard support']
  },
  {
    id: 'prem',
    name: 'Premium',
    price: 349,
    description: 'Priority seating and workshop access.',
    color: 'emerald',
    features: ['Front-row seating', 'Lunch included', 'Workshop access', 'Priority support']
  },
  {
    id: 'vip',
    name: 'VIP Experience',
    price: 599,
    description: 'The ultimate summit experience.',
    color: 'purple',
    features: ['Backstage access', 'Private lounge', 'Speaker meet & greet', 'Gala dinner', '24/7 Concierge']
  }
];

const EventDetails: React.FC<EventDetailsProps> = ({ user }) => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedBundle, setSelectedBundle] = useState<TicketBundle>(TICKET_BUNDLES[0]);
  const [paymentMethod, setPaymentMethod] = useState<'mobile' | 'card'>('mobile');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [generatedTicket, setGeneratedTicket] = useState<{id: string, hash: string} | null>(null);
  const [showSharePopover, setShowSharePopover] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location.origin}/#/event/${id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const generateSHA256 = async (input: string) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(input + Math.random().toString());
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const handleBooking = async () => {
    if (!user) {
      setError("Please login to purchase tickets.");
      return;
    }
    if (paymentMethod === 'mobile' && !phoneNumber) {
      setError("Please provide a phone number for mobile payment and WhatsApp delivery.");
      return;
    }

    setError(null);
    setLoading(true);
    setCurrentStep(1);

    setTimeout(async () => {
      setCurrentStep(2);
      const ticketId = `TIX-${selectedBundle.id.toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
      const hash = await generateSHA256(`${user.id}-${id}-${ticketId}`);
      
      setTimeout(() => {
        setCurrentStep(3);
        setGeneratedTicket({ id: ticketId, hash: hash });
        setTimeout(() => {
          setLoading(false);
          setSuccess(true);
        }, 2000);
      }, 1500);
    }, 2000);
  };

  const steps = [
    { id: 1, label: 'Selcom Verification', icon: 'fa-credit-card' },
    { id: 2, label: 'Secure Hashing', icon: 'fa-microchip' },
    { id: 3, label: 'Email & WhatsApp Dispatch', icon: 'fa-tower-broadcast' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative group overflow-hidden rounded-3xl">
            <img 
              src={`https://picsum.photos/seed/${id}/1200/600`} 
              className="w-full rounded-2xl shadow-2xl border border-slate-200 transition-transform duration-700 group-hover:scale-105"
              alt="Event banner"
            />
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="relative">
                <button 
                  onClick={() => setShowSharePopover(!showSharePopover)}
                  className="bg-white/95 backdrop-blur text-slate-900 w-12 h-12 rounded-full flex items-center justify-center shadow-2xl hover:bg-white hover:scale-110 transition-all border border-white/20"
                  aria-label="Share Event"
                >
                  <i className="fa-solid fa-arrow-up-from-bracket"></i>
                </button>
                
                {showSharePopover && (
                  <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-slate-100 p-6 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest">Share Event</h4>
                      <button onClick={() => setShowSharePopover(false)} className="text-slate-400 hover:text-slate-600 transition-colors"><i className="fa-solid fa-xmark"></i></button>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-200 rounded-2xl mb-6">
                      <input 
                        type="text" 
                        readOnly 
                        value={shareUrl} 
                        className="bg-transparent text-[10px] font-mono text-slate-500 w-full outline-none overflow-hidden"
                      />
                      <button 
                        onClick={handleCopyLink}
                        className={`text-xs px-4 py-2 rounded-xl font-black transition-all whitespace-nowrap ${copied ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
                      >
                        {copied ? <i className="fa-solid fa-check"></i> : 'Copy'}
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <a href={`https://wa.me/?text=${encodeURIComponent('Join me at Global Tech Summit: ' + shareUrl)}`} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all shadow-sm"><i className="fa-brands fa-whatsapp text-xl"></i></div>
                        <span className="text-[10px] font-bold text-slate-500">WhatsApp</span>
                      </a>
                      <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all shadow-sm"><i className="fa-brands fa-twitter text-xl"></i></div>
                        <span className="text-[10px] font-bold text-slate-500">Twitter</span>
                      </a>
                      <a href={`mailto:?subject=Event Invitation&body=Check out this event: ${shareUrl}`} className="flex flex-col items-center gap-2 group">
                        <div className="w-12 h-12 bg-slate-100 text-slate-600 rounded-2xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm"><i className="fa-solid fa-envelope text-xl"></i></div>
                        <span className="text-[10px] font-bold text-slate-500">Email</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-sm uppercase">
                <span className="bg-indigo-50 px-3 py-1 rounded-full">Global Tech Summit 2024</span>
              </div>
              <h1 className="text-5xl font-black text-slate-900 leading-[1.1] tracking-tight">Experience the <br/> Future of Innovation</h1>
              <div className="flex items-center gap-6 text-slate-500 font-medium">
                <span className="flex items-center gap-2"><i className="fa-solid fa-calendar text-indigo-500"></i> Oct 15, 2024</span>
                <span className="flex items-center gap-2"><i className="fa-solid fa-location-dot text-indigo-500"></i> San Francisco</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-black text-slate-900">Select Your Experience</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TICKET_BUNDLES.map((bundle) => (
                <button 
                  key={bundle.id}
                  onClick={() => setSelectedBundle(bundle)}
                  className={`relative p-6 rounded-3xl border-2 text-left transition-all duration-300 ${selectedBundle.id === bundle.id ? `border-${bundle.color}-600 bg-${bundle.color}-50/30 ring-4 ring-${bundle.color}-100 scale-[1.02]` : 'border-slate-100 bg-white hover:border-slate-200'}`}
                >
                  {selectedBundle.id === bundle.id && (
                    <div className={`absolute -top-3 -right-3 w-8 h-8 bg-${bundle.color}-600 text-white rounded-full flex items-center justify-center shadow-lg border-4 border-white`}>
                      <i className="fa-solid fa-check text-xs"></i>
                    </div>
                  )}
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-2 text-${bundle.color}-600`}>{bundle.name}</p>
                  <h4 className="text-3xl font-black text-slate-900 mb-2">${bundle.price}</h4>
                  <p className="text-xs text-slate-500 mb-6 leading-relaxed">{bundle.description}</p>
                  <ul className="space-y-2">
                    {bundle.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 text-[10px] font-bold text-slate-600 uppercase">
                        <i className={`fa-solid fa-circle-check text-${bundle.color}-500`}></i>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>

          <div className="p-8 bg-slate-900 rounded-[3rem] text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-12 opacity-10"><i className="fa-solid fa-shield-check text-9xl"></i></div>
            <div className="relative z-10">
              <h3 className="text-xl font-black mb-4 flex items-center gap-3">
                <i className="fa-solid fa-fingerprint text-indigo-400"></i>
                Secure Ticketing Protocol
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                Every ticket is unique. Once purchased via our Selcom gateway, we generate a SHA-256 hash representing your specific seat. This is verified at the door using our enterprise scanner.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-2xl sticky top-24">
            <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center justify-between">
              Order Summary
              <i className="fa-solid fa-receipt text-slate-200"></i>
            </h3>
            
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-xs font-bold rounded-2xl flex items-center gap-3 animate-shake">
                <i className="fa-solid fa-circle-exclamation"></i>
                {error}
              </div>
            )}

            {loading ? (
              <div className="py-12 space-y-10">
                <div className="relative w-28 h-28 mx-auto">
                   <div className="absolute inset-0 border-4 border-slate-50 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                   <i className={`fa-solid ${steps[currentStep-1]?.icon} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-indigo-600 text-3xl`}></i>
                </div>
                
                <div className="space-y-4">
                  {steps.map(step => (
                    <div key={step.id} className={`flex items-center gap-4 transition-all duration-500 ${currentStep >= step.id ? 'opacity-100 scale-100' : 'opacity-20 scale-95'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${currentStep > step.id ? 'bg-green-500 text-white' : 'bg-indigo-600 text-white'}`}>
                        {currentStep > step.id ? <i className="fa-solid fa-check"></i> : step.id}
                      </div>
                      <span className="text-xs font-black text-slate-700 uppercase tracking-widest">{step.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : success ? (
              <div className="text-center py-4 animate-in zoom-in duration-300">
                <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl shadow-2xl">
                  <i className="fa-solid fa-check-double"></i>
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">Access Granted</h4>
                <p className="text-sm text-slate-500 mb-8 font-medium px-4">Your hashed ticket has been dispatched to your email and WhatsApp.</p>
                
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8 text-left">
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Digital ID</p>
                  <p className="font-mono text-xs font-bold text-indigo-600 mb-4">{generatedTicket?.id}</p>
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">Crypto Signature</p>
                  <p className="font-mono text-[10px] text-slate-400 break-all leading-relaxed">{generatedTicket?.hash}</p>
                </div>

                <Link to="/profile" className="block w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-xl uppercase tracking-widest">
                  Open Digital Vault
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`bg-${selectedBundle.color}-100 text-${selectedBundle.color}-600 text-[10px] font-black px-3 py-1 rounded-full uppercase`}>{selectedBundle.name}</span>
                      <h4 className="font-black text-slate-900 text-xl mt-2">Summit Pass</h4>
                    </div>
                    <span className="text-3xl font-black text-slate-900">${selectedBundle.price}</span>
                  </div>
                  <div className="pt-4 border-t border-slate-200">
                     <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Selcom Service Fee</p>
                     <p className="text-sm font-bold text-slate-900">$2.50 included</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Delivery Details</label>
                  <div className="relative">
                    <i className="fa-brands fa-whatsapp absolute left-5 top-1/2 -translate-y-1/2 text-green-500 text-lg"></i>
                    <input 
                      type="tel" 
                      placeholder="WhatsApp Mobile (+255...)"
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-indigo-100 transition-all"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Payment Method</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setPaymentMethod('mobile')}
                      className={`flex flex-col items-center gap-3 p-5 border-2 rounded-3xl transition-all ${paymentMethod === 'mobile' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 text-slate-400 hover:border-slate-200'}`}
                    >
                      <i className="fa-solid fa-mobile-screen text-2xl"></i>
                      <span className="text-[10px] font-black uppercase">Mobile</span>
                    </button>
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`flex flex-col items-center gap-3 p-5 border-2 rounded-3xl transition-all ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50 text-indigo-600' : 'border-slate-100 text-slate-400 hover:border-slate-200'}`}
                    >
                      <i className="fa-solid fa-credit-card text-2xl"></i>
                      <span className="text-[10px] font-black uppercase">Card</span>
                    </button>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={handleBooking}
                    className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-lg hover:bg-slate-800 transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    <i className="fa-solid fa-lock text-sm text-indigo-400"></i>
                    Pay ${selectedBundle.price}
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-6 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                    <i className="fa-solid fa-shield-halved"></i> Global Selcom Gateway 3.0
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
