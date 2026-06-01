import { useState } from 'react';
import { MapPin, Search, Clock, Phone, Navigation, List } from 'lucide-react';
import Header from '../../shared/Header';
import Footer from '../../shared/Footer';
import { STORES } from '../../../data/stores';

type ViewMode = 'list' | 'map';

export default function StoreLocatorPage() {
  const [view, setView] = useState<ViewMode>('list');
  const [selectedStore, setSelectedStore] = useState<number>(1);

  const selected = STORES.find((s) => s.id === selectedStore)!;

  const MAP_PINS = [
    { top: '35%', left: '47%' },
    { top: '50%', left: '39%' },
    { top: '57%', left: '56%' },
    { top: '65%', left: '64%' },
    { top: '73%', left: '44%' },
  ];

  return (
    <div className="w-full max-w-[1200px] mx-auto bg-white shadow-2xl overflow-hidden rounded-b-2xl">
      <Header activeNav="locator" />

      {/* Page header */}
      <div className="px-8 py-8 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-5">FIND A STORE</h1>

        <div className="flex gap-3 max-w-2xl">
          <div className="flex-1 flex items-center gap-2 border border-gray-200 bg-white px-4 py-3 rounded-xl focus-within:border-[#D02027] focus-within:ring-2 focus-within:ring-red-100 transition-all shadow-sm">
            <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              placeholder="Enter zip code or city..."
              className="flex-1 text-sm text-gray-700 outline-none bg-transparent"
              readOnly
            />
          </div>
          <button className="bg-[#D02027] text-white font-black px-6 py-3 text-sm hover:bg-[#A8191E] transition-colors flex items-center gap-2 rounded-xl shadow-md">
            <Navigation className="w-4 h-4" />
            SEARCH
          </button>
          <button className="border border-gray-200 text-gray-600 font-semibold px-4 py-3 text-xs hover:border-[#D02027] hover:text-[#D02027] transition-colors flex items-center gap-2 rounded-xl">
            <MapPin className="w-4 h-4" />
            USE MY LOCATION
          </button>
        </div>
      </div>

      {/* View tabs */}
      <div className="flex border-b border-gray-100 px-8">
        {(['list', 'map'] as ViewMode[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex items-center gap-2 px-5 py-3.5 text-sm font-bold transition-all border-b-2 -mb-px ${
              view === v
                ? 'border-[#D02027] text-[#D02027]'
                : 'border-transparent text-gray-400 hover:text-gray-700'
            }`}
          >
            {v === 'list' ? <List className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
            {v === 'list' ? 'List View' : 'Map View'}
          </button>
        ))}
      </div>

      <div className="flex" style={{ minHeight: 580 }}>
        {/* Store list */}
        <div className="w-[400px] flex-shrink-0 border-r border-gray-100 overflow-auto">
          <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
            <p className="text-xs text-gray-500">
              <span className="font-black text-gray-900">{STORES.length} stores</span> near Providence, RI
            </p>
          </div>

          {STORES.map((store) => {
            const isSelected = store.id === selectedStore;
            return (
              <div
                key={store.id}
                onClick={() => setSelectedStore(store.id)}
                className={`p-5 border-b border-gray-50 cursor-pointer transition-all duration-200 ${
                  isSelected
                    ? 'bg-red-50 border-l-4 border-l-[#D02027]'
                    : 'hover:bg-gray-50 border-l-4 border-l-transparent'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className={`font-black text-sm leading-tight transition-colors ${isSelected ? 'text-[#D02027]' : 'text-gray-900'}`}>
                    {store.name}
                  </h3>
                  <span className="ml-3 flex-shrink-0 text-xs font-black text-white bg-[#1B2A47] px-2.5 py-1 rounded-full">
                    {store.distance} mi
                  </span>
                </div>

                <div className="flex items-start gap-2 text-gray-500 text-xs mb-2">
                  <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0 text-gray-400" />
                  <span>{store.address}, {store.city}, {store.state} {store.zip}</span>
                </div>

                <div className="flex items-center gap-2 text-xs mb-2">
                  <Clock className="w-3 h-3 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-500">{store.hours}</span>
                  {store.isOpen && (
                    <span className="bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full ml-1">
                      OPEN NOW
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs mb-4">
                  <Phone className="w-3 h-3 text-gray-400 flex-shrink-0" />
                  <span className="text-gray-500">{store.phone}</span>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-[#D02027] text-white text-xs font-black rounded-lg hover:bg-[#A8191E] transition-colors flex items-center justify-center gap-1.5 shadow-sm">
                    <Navigation className="w-3 h-3" /> DIRECTIONS
                  </button>
                  <button className="flex-1 py-2 border border-gray-200 text-gray-700 text-xs font-bold rounded-lg hover:border-[#D02027] hover:text-[#D02027] transition-colors">
                    STORE DETAILS
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Map panel */}
        <div className="flex-1 relative overflow-hidden" style={{ background: 'linear-gradient(145deg, #dde6f0 0%, #c8d8e8 100%)' }}>
          {/* Road grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.8) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.8) 2px, transparent 2px)',
              backgroundSize: '200px 200px',
            }}
          />

          {/* Simulated roads */}
          <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0 300 Q 300 250 600 300 T 1200 280" stroke="white" strokeWidth="6" fill="none" />
            <path d="M 200 0 Q 220 200 200 580" stroke="white" strokeWidth="4" fill="none" />
            <path d="M 500 0 Q 480 200 500 580" stroke="white" strokeWidth="8" fill="none" />
            <path d="M 0 150 L 1200 170" stroke="white" strokeWidth="3" fill="none" />
            <path d="M 0 420 Q 400 400 800 430 T 1200 420" stroke="white" strokeWidth="4" fill="none" />
          </svg>

          {/* Map pins */}
          {STORES.map((store, i) => {
            const pos = MAP_PINS[i] ?? { top: '50%', left: '50%' };
            const isSelected = store.id === selectedStore;

            return (
              <button
                key={store.id}
                onClick={() => setSelectedStore(store.id)}
                className="absolute flex flex-col items-center gap-0 group"
                style={{ top: pos.top, left: pos.left, transform: 'translate(-50%, -100%)' }}
              >
                <div className={`relative transition-all duration-300 ${isSelected ? 'scale-125' : 'group-hover:scale-110'}`}>
                  <MapPin
                    className="w-9 h-9 drop-shadow-lg"
                    style={{ color: isSelected ? '#D02027' : '#A8191E' }}
                    fill={isSelected ? '#D02027' : '#c0392b'}
                  />
                  {isSelected && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-[#D02027] animate-ping" />
                  )}
                </div>
                {isSelected && (
                  <div className="bg-white text-xs font-black text-gray-800 px-3 py-1.5 rounded-xl shadow-xl whitespace-nowrap -mt-1 border border-gray-100">
                    {store.name}
                    <div className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-gray-100 rotate-45" />
                  </div>
                )}
              </button>
            );
          })}

          {/* Selected store info card */}
          <div className="absolute bottom-5 left-5 right-5 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-black text-gray-900 text-sm">{selected.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{selected.address}, {selected.city}, {selected.state}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-500">{selected.hours}</span>
                  {selected.isOpen && (
                    <span className="bg-green-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full">OPEN</span>
                  )}
                </div>
              </div>
              <button className="bg-[#D02027] text-white px-4 py-2 text-xs font-black rounded-xl hover:bg-[#A8191E] transition-colors flex items-center gap-1.5 shadow-md flex-shrink-0 ml-3">
                <Navigation className="w-3.5 h-3.5" /> DIRECTIONS
              </button>
            </div>
          </div>

          {/* Zoom controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-1">
            {['+', '−'].map((ctrl) => (
              <button
                key={ctrl}
                className="w-9 h-9 bg-white rounded-xl shadow-md text-gray-700 font-bold text-lg hover:bg-gray-50 transition-colors flex items-center justify-center border border-gray-100"
              >
                {ctrl}
              </button>
            ))}
          </div>

          {/* Attribution */}
          <div className="absolute bottom-20 right-3 bg-white/80 backdrop-blur-sm text-[10px] text-gray-400 px-2 py-1 rounded-md">
            Map data © OpenStreetMap
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
