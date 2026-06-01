import { Menu, ShoppingCart, Search, X, Gift } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = ['Crazy Deals', 'Weekly Circular', 'Departments', 'Store Locator', 'About Us'];

const DEAL_STRIP_MESSAGES = [
  '🤪 CRAZY DEAL · K-Cups 24ct — pay $6.99, get $6.99 gift card back!',
  '🤪 CRAZY DEAL · Cereal 18oz — pay $2.49, get $2.49 gift card back!',
  '🤪 CRAZY DEAL · Protein Bars — pay $7.99, get $7.99 gift card back!',
  '⚡ 200+ deals · New every Thursday · Shop for Free* with Crazy Deals',
];

export default function MobileHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dealIdx] = useState(0);

  return (
    <header>
      {/* Top bar */}
      <div className="bg-[#D02027] px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setMenuOpen((v) => !v)} className="text-white p-1">
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex flex-col leading-none text-center">
            <span className="text-white font-black text-sm tracking-tight">OCEAN STATE JOB LOT</span>
          </div>
          <button className="text-white p-1 relative">
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-0.5 -right-0.5 bg-[#1B2A47] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </button>
        </div>

        {/* Search bar */}
        <div className="flex items-center bg-white overflow-hidden">
          <input
            type="text"
            placeholder="Search deals..."
            className="flex-1 px-3 py-2 text-sm text-gray-700 outline-none"
            readOnly
          />
          <button className="bg-[#A8191E] px-3 py-2">
            <Search className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Deal ticker strip */}
      <div className="bg-[#1B2A47] px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white text-xs font-semibold flex-1 min-w-0">
          <span className="animate-pulse text-yellow-300 flex-shrink-0">●</span>
          <span className="truncate">{DEAL_STRIP_MESSAGES[dealIdx]}</span>
        </div>
        <a href="#" className="flex-shrink-0 ml-3 flex items-center gap-1 bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full hover:bg-purple-700 transition-colors">
          <Gift className="w-2.5 h-2.5" /> FREE*
        </a>
      </div>

      {/* Slide-down menu */}
      {menuOpen && (
        <nav className="bg-[#1B2A47] border-b border-white/10">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              className="w-full text-left px-5 py-3.5 text-sm font-semibold text-white/80 hover:text-white hover:bg-white/10 border-b border-white/5 transition-colors"
            >
              {link}
            </button>
          ))}
          {/* Crazy Deals CTA in menu */}
          <div className="px-5 py-4 bg-purple-900/40 border-t border-purple-500/30">
            <div className="flex items-center gap-2 mb-1">
              <Gift className="w-3.5 h-3.5 text-yellow-300" />
              <span className="text-xs font-black text-yellow-300">🤪 CRAZY DEALS</span>
            </div>
            <div className="text-xs text-white/70 mb-2">Buy the product · Get the price back as a gift card · <span className="text-yellow-300 font-bold">Shop for Free!*</span></div>
            <button className="w-full py-2 bg-purple-600 text-white text-xs font-black rounded-lg hover:bg-purple-700 transition-colors">
              SEE ALL CRAZY DEALS →
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
