import { ShoppingCart, Search, MapPin, ChevronDown, Tag, Gift } from 'lucide-react';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { label: 'Weekly Circular', key: 'circular' },
  { label: 'Departments',     key: 'departments', hasChevron: true },
  { label: 'Store Locator',   key: 'locator' },
  { label: 'About Us',        key: 'about' },
];

const TICKER_MESSAGES = [
  '🤪 CRAZY DEAL · Honey Nut Cereal 18oz — pay $2.49, get a $2.49 gift card back · Shop for FREE!',
  '🤪 CRAZY DEAL · Dark Roast K-Cups 24ct — pay $6.99, get a $6.99 gift card back · Shop for FREE!',
  '🤪 CRAZY DEAL · Whey Protein Bars 12ct — pay $7.99, get a $7.99 gift card back · Shop for FREE!',
  '⚡ 200+ new closeout deals added every Thursday — don\'t miss out!',
  '🤪 CRAZY DEAL · Vanilla Soy Candle Set — pay $6.99, get a $6.99 gift card back · Shop for FREE!',
  '⏱ Limited quantities in stores & online — prices this low won\'t last!',
];

interface HeaderProps {
  activeNav?: string;
}

export default function Header({ activeNav }: HeaderProps) {
  const [tickerIdx, setTickerIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setTickerIdx((i) => (i + 1) % TICKER_MESSAGES.length);
        setVisible(true);
      }, 350);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <header>
      {/* Animated deal ticker */}
      <div className="bg-[#1B2A47] text-white text-center py-2 text-xs font-semibold overflow-hidden relative">
        <span
          className="transition-all duration-300 inline-flex items-center gap-2"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(-6px)' }}
        >
          {TICKER_MESSAGES[tickerIdx]}
        </span>
        {/* Crazy Deals CTA pill */}
        <a
          href="#"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-purple-600 text-white text-[10px] font-black px-3 py-1 rounded-full hover:bg-purple-700 transition-colors flex items-center gap-1"
        >
          <Gift className="w-2.5 h-2.5" /> CRAZY DEALS
        </a>
      </div>

      {/* Main header */}
      <div className="bg-[#D02027] px-8 py-4 flex items-center gap-6">
        <div className="flex-shrink-0">
          <div className="flex flex-col leading-none">
            <span className="text-white font-black text-[22px] tracking-tight">OCEAN STATE</span>
            <span className="text-white font-black text-[22px] tracking-tight">JOB LOT</span>
          </div>
        </div>

        <div className="flex-1 max-w-xl">
          <div className="flex items-center bg-white overflow-hidden shadow-sm">
            <input
              type="text"
              placeholder="Search deals, products, categories..."
              className="flex-1 px-4 py-2.5 text-sm text-gray-700 outline-none"
              readOnly
            />
            <button className="bg-[#A8191E] px-4 py-2.5 hover:bg-[#8B1418] transition-colors">
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-6 flex-shrink-0 ml-auto">
          <button className="flex flex-col items-center text-white/85 hover:text-white text-xs gap-0.5 transition-colors">
            <MapPin className="w-5 h-5" />
            <span>Find Store</span>
          </button>
          <button className="flex flex-col items-center text-white/85 hover:text-white text-xs gap-0.5 transition-colors relative">
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            <span className="absolute -top-1 -right-2.5 bg-[#1B2A47] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
          </button>
        </div>
      </div>

      {/* Nav bar */}
      <nav className="bg-[#A8191E]">
        <div className="px-8 flex items-center justify-between">
          <div className="flex">
            {/* Crazy Deals highlighted link */}
            <button className="px-5 py-3 text-sm font-black transition-colors flex items-center gap-1.5 text-yellow-300 hover:text-yellow-200 hover:bg-[#8B1418]">
              <Gift className="w-3.5 h-3.5" />
              Crazy Deals
              <span className="ml-0.5 bg-yellow-300 text-purple-900 text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none">FREE*</span>
            </button>
            {NAV_LINKS.map(({ label, key, hasChevron }) => (
              <button
                key={key}
                className={`px-5 py-3 text-sm font-semibold transition-colors flex items-center gap-1 ${
                  activeNav === key
                    ? 'text-white bg-[#8B1418] border-b-2 border-white'
                    : 'text-white/85 hover:text-white hover:bg-[#8B1418]'
                }`}
              >
                {label}
                {hasChevron && <ChevronDown className="w-3 h-3" />}
              </button>
            ))}
          </div>
          {/* Nav callout */}
          <div className="flex items-center gap-2 text-white/80 text-xs font-semibold">
            <span className="animate-pulse text-yellow-300">●</span>
            <span>Crazy Deals live now · Shop for Free*</span>
          </div>
        </div>
      </nav>
    </header>
  );
}
