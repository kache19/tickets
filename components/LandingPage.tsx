
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const MOCK_EVENTS = [
  {
    id: '1',
    title: 'Global Tech Summit 2024',
    location: 'San Francisco, CA / Online',
    date: 'Oct 15, 2024',
    category: 'Technology',
    imageUrl: 'https://picsum.photos/seed/tech/800/600',
    price: '$199'
  },
  {
    id: '2',
    title: 'Afrobeat Music Festival',
    location: 'Lagos, Nigeria',
    date: 'Dec 22, 2024',
    category: 'Music',
    imageUrl: 'https://picsum.photos/seed/music/800/600',
    price: 'Free'
  },
  {
    id: '3',
    title: 'International Food Expo',
    location: 'Paris, France',
    date: 'Nov 05, 2024',
    category: 'Food',
    imageUrl: 'https://picsum.photos/seed/food/800/600',
    price: '€45'
  },
  {
    id: '4',
    title: 'Web3 & Blockchain Workshop',
    location: 'Dubai, UAE',
    date: 'Nov 20, 2024',
    category: 'Education',
    imageUrl: 'https://picsum.photos/seed/web3/800/600',
    price: '$50'
  }
];

const LandingPage: React.FC = () => {
  const [search, setSearch] = useState('');

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-indigo-900 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-indigo-800 opacity-90"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
            Discover Incredible Events <br/> <span className="text-indigo-300 underline decoration-indigo-400">Anywhere on Earth</span>
          </h1>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            From local meetups to global festivals, secure your spot in seconds. One platform for all your ticketing needs.
          </p>
          
          <div className="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2">
            <div className="flex-grow flex items-center px-4">
              <i className="fa-solid fa-magnifying-glass text-slate-400 mr-3"></i>
              <input 
                type="text" 
                placeholder="Search events, cities, categories..." 
                className="w-full py-3 outline-none text-slate-700"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex-grow flex items-center px-4 border-l border-slate-100 hidden md:flex">
              <i className="fa-solid fa-location-dot text-slate-400 mr-3"></i>
              <input type="text" placeholder="Location" className="w-full py-3 outline-none text-slate-700" />
            </div>
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto pb-4 gap-4 no-scrollbar">
            {['All', 'Music', 'Technology', 'Food', 'Education', 'Sports', 'Art', 'Networking'].map(cat => (
              <button key={cat} className="px-6 py-2 rounded-full border border-slate-200 text-sm font-medium hover:border-indigo-600 hover:text-indigo-600 whitespace-nowrap transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Event Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Featured Events</h2>
          <Link to="/" className="text-indigo-600 font-semibold hover:underline">View all</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_EVENTS.map(event => (
            <Link key={event.id} to={`/event/${event.id}`} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="relative aspect-video">
                <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg font-bold text-slate-900 text-sm shadow-sm">
                  {event.price}
                </div>
              </div>
              <div className="p-5">
                <p className="text-indigo-600 text-xs font-bold uppercase tracking-wider mb-2">{event.category}</p>
                <h3 className="font-bold text-lg text-slate-900 mb-2 leading-tight group-hover:text-indigo-600 transition-colors">
                  {event.title}
                </h3>
                <div className="flex items-center text-slate-500 text-sm mb-1">
                  <i className="fa-solid fa-calendar-days w-5"></i>
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-slate-500 text-sm">
                  <i className="fa-solid fa-location-dot w-5"></i>
                  <span>{event.location}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Built for Organizers Anywhere</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Launch your event in minutes with support for global payments (Stripe, PayPal, Flutterwave, M-Pesa), real-time analytics, and secure QR-based validation.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                  <i className="fa-solid fa-check"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Multi-Currency Support</h4>
                  <p className="text-sm text-slate-500">Sell tickets in USD, EUR, NGN, KES, and more.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
                  <i className="fa-solid fa-qrcode"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Built-in QR Scanner</h4>
                  <p className="text-sm text-slate-500">Fast check-ins with our integrated validation system.</p>
                </div>
              </div>
            </div>
            
            <Link 
              to="/organizer" 
              className="group relative inline-flex items-center justify-center px-10 py-5 font-black text-white bg-indigo-600 rounded-[2rem] overflow-hidden transition-all duration-300 hover:bg-indigo-700 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:shadow-[0_25px_60px_rgba(79,70,229,0.4)]"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
              <span className="relative flex items-center gap-3 tracking-widest uppercase text-sm">
                Start Organizing Now
                <i className="fa-solid fa-arrow-right group-hover:translate-x-2 transition-transform duration-300"></i>
              </span>
            </Link>
          </div>
          <div className="relative">
            <img src="https://picsum.photos/seed/dashboard/800/600" className="rounded-2xl shadow-2xl border-4 border-white" alt="Organizer Dashboard" />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-slate-400">TICKET SALES</span>
                <span className="text-green-500 text-xs font-bold">+12%</span>
              </div>
              <div className="text-3xl font-black text-slate-900">$24,450.00</div>
              <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-indigo-600"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
