import { useState } from 'react';
import { MapPin, Search, Clock, Phone, Navigation, List } from 'lucide-react';
import MobileHeader from '../../shared/MobileHeader';
import { STORES } from '../../../data/stores';

type ViewMode = 'list' | 'map';

const MAP_PINS = [
  { top: '30%', left: '50%' },
  { top: '45%', left: '38%' },
  { top: '52%', left: '60%' },
  { top: '62%', left: '68%' },
  { top: '72%', left: '42%' },
];

export default function MobileStoreLocatorPage() {
  const [view, setView] = useState<ViewMode>('list');
  const [selectedStore, setSelectedStore] = useState<number>(1);

  const selected = STORES.find((s) => s.id === selectedStore)!;

  return (
    <div className="w-[375px] mx-auto bg-white shadow-2xl overflow-hidden rounded-b-2xl">
      <MobileHeader />

      {/* Page title + search */}
      <div className="px-4 py-5 bg-gray-50 border-b border-gray-100 space-y-3">
        <h1 className="text-xl font-black text-gray-900 tracking-tight">FIND A STORE</h1>

        <div className="flex items-center gap-2 border border-gray-200 bg-white px-3.5 py-2.5 rounded-xl focus-within:border-[#D02027] focus-within:ring-2 focus-within:ring-red-50 transition-all shadow-sm">
          <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="Enter zip code or city..."
            className="flex-1 text-sm text-gray-700 outline-none bg-transparent"
            readOnly
          />
        </div>

        <button className="w-full flex items-center justify-center gap-2 bg-[#D02027] text-white py-2.5 text-sm font-black hover:bg-[#A8191E] transition-colors rounded-xl shadow-md">
          <Navigation className="w-4 h-4" />
          USE MY LOCATION
        </button>
      </div>

      {/* View toggle */}
      <div className="flex p-3 gap-2.5 border-b border-gray-100 bg-white">
        <button
          onClick={() => setView('list')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-black rounded-xl transition-all ${
            view === 'list' ? 'bg-[#D02027] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <List className="w-3.5 h-3.5" />
          LIST VIEW
        </button>
        <button
          onClick={() => setView('map')}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-black rounded-xl transition-all ${
            view === 'map' ? 'bg-[#D02027] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <MapPin className="w-3.5 h-3.5" />
          MAP VIEW
        </button>
      </div>

      {/* Results count */}
      <div className="px-4 py-2.5 bg-gray-50/50 border-b border-gray-100">
        <p className="text-xs text-gray-500">
          <span className="font-black text-gray-900">{STORES.length} stores</span> near Providence, RI
        </p>
      </div>

      {view === 'list' ? (
        /* Store list */
        <div className="divide-y divide-gray-50">
          {STORES.map((store) => {
            const isSelected = store.id === selectedStore;
            return (
              <div
                key={store.id}
                onClick={() => setSelectedStore(store.id)}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  isSelected ? 'bg-red-50 border-l-4 border-l-[#D02027]' : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`font-black text-sm leading-tight transition-colors ${isSelected ? 'text-[#D02027]' : 'text-gray-900'}`}>
                    {store.name}
                  </h3>
                  <span className="ml-2 flex-shrink-0 text-xs font-black text-white bg-[#1B2A47] px-2.5 py-1 rounded-full">
                    {store.distance} mi
                  </span>
                </div>

                <div className="flex items-start gap-2 text-gray-500 text-xs mb-2">
                  <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0 text-gray-400" />
                  <span>{store.address}, {store.city}, {store.state} {store.zip}</span>
                </div>

                <div className="flex items-center gap-2 text-xs mb-1.5">
                  <Clock className="w-3 h-3 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-500 leading-tight">{store.hours}</span>
                  {store.isOpen && (
                    <span className="bg-green-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full flex-shrink-0">OPEN</span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs mb-3.5">
                  <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-500">{store.phone}</span>
                </div>

                <div className="flex gap-2.5">
                  <button className="flex-1 py-2 bg-[#D02027] text-white text-xs font-black rounded-xl hover:bg-[#A8191E] transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                    <Navigation className="w-3 h-3" /> DIRECTIONS
                  </button>
                  <button className="flex-1 py-2 border border-gray-200 text-gray-700 text-xs font-bold rounded-xl hover:border-[#D02027] hover:text-[#D02027] transition-colors">
                    STORE HOURS
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Map view */
        <div className="relative" style={{ height: 420 }}>
          {/* Map background */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(145deg, #dde6f0 0%, #c8d8e8 100%)' }}>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.45) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
            {/* Roads */}
            <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0 200 Q 180 180 375 200" stroke="white" strokeWidth="6" fill="none" />
              <path d="M 130 0 Q 140 150 130 420" stroke="white" strokeWidth="4" fill="none" />
              <path d="M 270 0 Q 260 150 270 420" stroke="white" strokeWidth="7" fill="none" />
              <path d="M 0 100 L 375 110" stroke="white" strokeWidth="3" fill="none" />
              <path d="M 0 310 Q 200 295 375 310" stroke="white" strokeWidth="4" fill="none" />
            </svg>

            {/* Pins */}
            {STORES.map((store, i) => {
              const pos = MAP_PINS[i] ?? { top: '50%', left: '50%' };
              const isSelected = store.id === selectedStore;
              return (
                <button
                  key={store.id}
                  onClick={() => setSelectedStore(store.id)}
                  className="absolute flex flex-col items-center group"
                  style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -100%)' }}
                >
                  <div className={`transition-all duration-300 ${isSelected ? 'scale-125' : 'group-hover:scale-110'}`}>
                    <MapPin
                      className="w-8 h-8 drop-shadow-lg"
                      style={{ color: isSelected ? '#D02027' : '#A8191E' }}
                      fill={isSelected ? '#D02027' : '#c0392b'}
                    />
                  </div>
                  {isSelected && (
                    <div className="bg-white text-[11px] font-black text-gray-800 px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap -mt-1 border border-gray-100 relative">
                      {store.name}
                    </div>
                  )}
                </button>
              );
            })}

            {/* Zoom controls */}
            <div className="absolute top-3 right-3 flex flex-col gap-1">
              {['+', '−'].map((ctrl) => (
                <button key={ctrl} className="w-8 h-8 bg-white rounded-lg shadow-md text-gray-700 font-bold text-base flex items-center justify-center border border-gray-100 hover:bg-gray-50 transition-colors">
                  {ctrl}
                </button>
              ))}
            </div>

            <div className="absolute bottom-2 right-2 bg-white/75 backdrop-blur-sm text-[9px] text-gray-400 px-2 py-1 rounded-md">
              © OpenStreetMap
            </div>
          </div>

          {/* Selected store card overlay */}
          <div className="absolute bottom-3 left-3 right-3 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-black text-gray-900 text-sm truncate">{selected.name}</h3>
                  {selected.isOpen && (
                    <span className="flex-shrink-0 bg-green-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full">OPEN</span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{selected.address}, {selected.city}</p>
                <p className="text-xs text-gray-400 mt-0.5">{selected.phone}</p>
              </div>
              <button className="flex-shrink-0 bg-[#D02027] text-white px-3 py-2 text-xs font-black rounded-xl hover:bg-[#A8191E] transition-colors flex items-center gap-1.5 shadow-md">
                <Navigation className="w-3 h-3" /> GO
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-[#1B2A47] px-5 py-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          {[
            { heading: 'Customer Service', links: ['Contact Us', 'FAQs'] },
            { heading: 'Our Stores', links: ['Find a Store', 'Store Hours'] },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">{heading}</h3>
              {links.map((link) => (
                <a key={link} href="#" className="block text-xs text-white/50 hover:text-white transition-colors mb-1">{link}</a>
              ))}
            </div>
          ))}
        </div>
        <p className="text-[10px] text-white/25 pt-3 border-t border-white/10">
          © 2025 Ocean State Job Lot
        </p>
      </div>
    </div>
  );
}
