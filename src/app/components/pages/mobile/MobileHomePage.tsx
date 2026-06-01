import { MapPin, ChevronRight, Tag, Zap, TrendingUp, Gift } from 'lucide-react';
import MobileHeader from '../../shared/MobileHeader';
import { PRODUCTS, CATEGORIES, type Product } from '../../../data/products';

const BADGE_CONFIG: Record<string, { bg: string; label: string }> = {
  hot:     { bg: 'bg-[#D02027] text-white',  label: '🔥 HOT'     },
  limited: { bg: 'bg-orange-500 text-white',  label: '⏱ LIMITED' },
  new:     { bg: 'bg-blue-600 text-white',    label: '✨ NEW'     },
};

function MobileDealRow({ product }: { product: Product }) {
  const savings = Math.round((1 - product.salePrice / product.regularPrice) * 100);
  const badge = product.badge ? BADGE_CONFIG[product.badge] : null;

  return (
    <div className={`flex gap-3.5 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group p-3.5 bg-white ${
      product.crazyDeal ? 'border-2 border-purple-200 hover:border-purple-400' : 'border border-gray-100 hover:border-red-100'
    }`}>
      <div
        className="w-20 h-20 flex-shrink-0 rounded-xl flex items-center justify-center text-3xl relative overflow-hidden"
        style={{ backgroundColor: product.bg }}
      >
        <span className="group-hover:scale-110 transition-transform duration-300 select-none">{product.emoji}</span>
        {product.crazyDeal ? (
          <span className="absolute top-1 left-1 bg-purple-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
            <Gift className="w-2 h-2" /> FREE*
          </span>
        ) : badge ? (
          <span className={`absolute top-1 left-1 ${badge.bg} text-[8px] font-black px-1.5 py-0.5 rounded-full`}>
            {badge.label}
          </span>
        ) : null}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <p className="text-[9px] uppercase tracking-widest text-gray-400 font-medium mb-0.5">{product.category}</p>
          <h3 className={`text-sm font-semibold leading-snug line-clamp-2 transition-colors ${
            product.crazyDeal ? 'text-gray-900 group-hover:text-purple-700' : 'text-gray-900 group-hover:text-[#D02027]'
          }`}>
            {product.name}
          </h3>
        </div>
        {product.crazyDeal && product.giftCardValue ? (
          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
            <span className="text-xs font-semibold text-purple-500">Pay ${product.salePrice.toFixed(2)}</span>
            <span className="text-purple-300">·</span>
            <span className="text-xs font-semibold text-green-600">+${product.giftCardValue.toFixed(2)} gift card</span>
            <span className="ml-auto text-[10px] bg-purple-600 text-yellow-300 font-black px-2 py-0.5 rounded-full">FREE!*</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-lg font-black text-[#D02027]">${product.salePrice.toFixed(2)}</span>
            <span className="text-xs text-gray-400 line-through">${product.regularPrice.toFixed(2)}</span>
            <span className="ml-auto text-[10px] bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 font-bold rounded-full">
              {savings}% OFF
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MobileHomePage() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div className="w-[375px] mx-auto bg-white shadow-2xl overflow-hidden rounded-b-2xl">
      <MobileHeader />

      {/* Hero */}
      <section
        className="px-5 py-9 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #D02027 0%, #7A1015 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/15 border border-white/25 text-white px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4">
            <Zap className="w-3 h-3 text-yellow-300 fill-yellow-300" />
            New deals every week
          </div>

          <h1 className="text-3xl font-black text-white mb-2 leading-tight tracking-tight">
            THIS WEEK'S<br />HOTTEST DEALS
          </h1>
          <p className="text-white/65 text-sm mb-6">
            Incredible savings while supplies last.
          </p>

          {/* Mini stats */}
          <div className="flex items-center justify-center gap-6 mb-6">
            {[{ v: '200+', l: 'Deals' }, { v: '70%', l: 'Max Off' }, { v: '130+', l: 'Stores' }].map(({ v, l }) => (
              <div key={l} className="text-center">
                <div className="text-xl font-black text-white leading-none">{v}</div>
                <div className="text-white/50 text-[10px] uppercase tracking-wide mt-0.5">{l}</div>
              </div>
            ))}
          </div>

          <button className="w-full bg-white text-[#D02027] font-black py-3.5 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors mb-3 rounded-xl shadow-lg">
            <Tag className="w-4 h-4" />
            VIEW WEEKLY CIRCULAR
          </button>
          <button className="w-full border-2 border-white/50 text-white font-bold py-3.5 text-sm flex items-center justify-center gap-2 hover:bg-white/10 transition-colors rounded-xl">
            <MapPin className="w-4 h-4" />
            FIND A STORE
          </button>
        </div>
      </section>

      {/* Crazy Deals banner */}
      <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #4C1D95 0%, #2E1065 100%)' }}>
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '16px 16px' }}
        />
        <div className="relative px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-1.5 mb-1">
                <Gift className="w-4 h-4 text-yellow-300" />
                <span className="text-xs font-black text-yellow-300 uppercase tracking-wide">🤪 Crazy Deals</span>
              </div>
              <p className="text-white text-sm font-bold leading-snug">
                Buy it. Get it back.<br />
                <span className="text-yellow-300">Shop for Free!*</span>
              </p>
              <p className="text-purple-300 text-[10px] mt-1 leading-tight">
                Purchase = gift card back for same amount
              </p>
            </div>
            <button className="flex-shrink-0 bg-yellow-400 text-purple-900 font-black text-xs px-4 py-2.5 rounded-xl hover:bg-yellow-300 transition-colors shadow-lg">
              SEE ALL →
            </button>
          </div>
        </div>
      </div>

      {/* Category pills */}
      <div className="bg-[#1B2A47] px-4 py-3.5 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <button className="flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 bg-purple-600/80 hover:bg-purple-600 text-white text-xs font-black rounded-full border border-purple-400/50 transition-all">
          <Gift className="w-3 h-3 text-yellow-300" />
          <span>Crazy Deals</span>
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            className="flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 text-white/65 hover:text-white text-xs font-medium bg-white/10 hover:bg-white/20 rounded-full transition-all"
          >
            <span>{cat.emoji}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      {/* Featured deals */}
      <section className="px-4 py-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <TrendingUp className="w-3 h-3 text-[#D02027]" />
              <span className="text-[9px] font-black uppercase tracking-widest text-[#D02027]">This Week Only</span>
            </div>
            <h2 className="text-base font-black text-gray-900 tracking-tight">FEATURED DEALS</h2>
          </div>
          <button className="flex items-center gap-0.5 text-[#D02027] text-xs font-bold hover:underline">
            View all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {featured.map((product) => (
            <MobileDealRow key={product.id} product={product} />
          ))}
        </div>

        <button className="mt-4 w-full border-2 border-[#D02027] text-[#D02027] font-black py-3 text-sm flex items-center justify-center gap-1.5 hover:bg-[#D02027] hover:text-white transition-colors rounded-xl">
          VIEW ALL DEALS <ChevronRight className="w-4 h-4" />
        </button>
      </section>

      {/* Shop by category */}
      <section className="px-4 pb-6 pt-1 border-t border-gray-100">
        <h2 className="text-sm font-black text-gray-800 mb-3 tracking-tight pt-4">SHOP BY CATEGORY</h2>
        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.slice(0, 4).map((cat) => (
            <button
              key={cat.name}
              className="flex items-center gap-3 p-3.5 rounded-2xl border border-gray-100 hover:border-red-100 hover:shadow-md transition-all text-left group shadow-sm"
              style={{ backgroundColor: cat.bg }}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200 select-none">{cat.emoji}</span>
              <span className="text-xs font-bold text-gray-800 leading-tight">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="bg-[#1B2A47] px-5 py-7 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          {[
            { heading: 'Customer Service', links: ['Contact Us', 'FAQs', 'Return Policy'] },
            { heading: 'Our Stores', links: ['Find a Store', 'Store Hours'] },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-white/45 mb-2">{heading}</h3>
              <div className="space-y-1.5">
                {links.map((link) => (
                  <a key={link} href="#" className="block text-xs text-white/50 hover:text-white transition-colors">{link}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-white/25 pt-3 border-t border-white/10">
          © 2025 Ocean State Job Lot · All Rights Reserved
        </p>
      </div>
    </div>
  );
}
