import { MapPin, ChevronRight, Tag, Zap, TrendingUp, ShoppingBag, Gift } from 'lucide-react';
import Header from '../../shared/Header';
import Footer from '../../shared/Footer';
import { PRODUCTS, CATEGORIES, type Product } from '../../../data/products';

const BADGE_CONFIG: Record<string, { bg: string; label: string }> = {
  hot:     { bg: 'bg-[#D02027] text-white',  label: '🔥 HOT DEAL'  },
  limited: { bg: 'bg-orange-500 text-white',  label: '⏱ LIMITED'   },
  new:     { bg: 'bg-blue-600 text-white',    label: '✨ NEW'       },
};

function ProductCard({ product }: { product: Product }) {
  const savings = Math.round((1 - product.salePrice / product.regularPrice) * 100);
  const badge = product.badge ? BADGE_CONFIG[product.badge] : null;

  return (
    <div className={`group rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white ${
      product.crazyDeal
        ? 'border-2 border-purple-200 hover:border-purple-400'
        : 'border border-gray-100 hover:border-red-100'
    }`}>
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ backgroundColor: product.bg }}>
        <div className="aspect-[4/3] flex items-center justify-center">
          <span className="text-6xl select-none transform group-hover:scale-110 transition-transform duration-500 drop-shadow-sm">
            {product.emoji}
          </span>
        </div>
        {/* Crazy Deal badge takes priority */}
        {product.crazyDeal ? (
          <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
            <Gift className="w-2.5 h-2.5" /> CRAZY DEAL
          </span>
        ) : badge ? (
          <span className={`absolute top-3 left-3 ${badge.bg} text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm`}>
            {badge.label}
          </span>
        ) : null}
        {/* Hover CTA overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className={`w-full py-2 font-black text-xs rounded transition-colors ${
            product.crazyDeal
              ? 'bg-purple-600 text-white hover:bg-purple-700'
              : 'bg-white text-[#D02027] hover:bg-[#D02027] hover:text-white'
          }`}>
            {product.crazyDeal ? '🤪 VIEW CRAZY DEAL →' : 'VIEW DEAL →'}
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">
          {product.category}
        </p>
        <h3 className={`text-sm font-semibold mb-3 line-clamp-2 leading-snug transition-colors ${
          product.crazyDeal ? 'text-gray-900 group-hover:text-purple-700' : 'text-gray-900 group-hover:text-[#D02027]'
        }`}>
          {product.name}
        </h3>

        {product.crazyDeal && product.giftCardValue ? (
          /* Crazy Deal price display */
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-2.5 mb-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-purple-500 font-bold uppercase tracking-wide">You pay</span>
              <span className="text-lg font-black text-purple-700">${product.salePrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-purple-500 font-bold uppercase tracking-wide">Gift card back</span>
              <span className="text-sm font-black text-purple-600">+${product.giftCardValue.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 bg-purple-600 rounded-lg py-1">
              <Gift className="w-3 h-3 text-yellow-300" />
              <span className="text-[11px] font-black text-yellow-300 tracking-wide">SHOP FOR FREE!*</span>
            </div>
          </div>
        ) : (
          <div className="flex items-end justify-between">
            <div className="leading-none">
              <span className="text-2xl font-black text-[#D02027]">${product.salePrice.toFixed(2)}</span>
              <span className="text-xs text-gray-400 line-through ml-1.5">${product.regularPrice.toFixed(2)}</span>
            </div>
            <span className="bg-green-50 text-green-700 border border-green-200 text-[11px] font-bold px-2 py-0.5 rounded-full">
              {savings}% OFF
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function CrazyDealCard({ product }: { product: Product }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border-2 border-purple-100 hover:border-purple-400">
      <div className="relative overflow-hidden" style={{ backgroundColor: product.bg }}>
        <div className="aspect-[4/3] flex items-center justify-center">
          <span className="text-5xl select-none group-hover:scale-110 transition-transform duration-300">{product.emoji}</span>
        </div>
        <span className="absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
          <Gift className="w-2.5 h-2.5" /> CRAZY DEAL
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-purple-900/70 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full py-2 bg-yellow-400 text-purple-900 font-black text-xs rounded hover:bg-yellow-300 transition-colors">
            🤪 SHOP FOR FREE →
          </button>
        </div>
      </div>
      <div className="p-3.5">
        <p className="text-[9px] uppercase tracking-widest text-purple-400 font-bold mb-1">{product.category}</p>
        <h3 className="text-sm font-semibold text-gray-900 mb-3 line-clamp-2 leading-snug group-hover:text-purple-700 transition-colors">
          {product.name}
        </h3>
        <div className="space-y-1.5 bg-purple-50 rounded-xl p-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-purple-500 font-semibold">You pay</span>
            <span className="font-black text-gray-900">${product.salePrice.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-purple-500 font-semibold">Gift card back</span>
            <span className="font-black text-green-600">+${product.giftCardValue?.toFixed(2)}</span>
          </div>
          <div className="h-px bg-purple-100" />
          <div className="flex items-center justify-between text-xs">
            <span className="text-purple-700 font-black">Net cost</span>
            <span className="font-black text-purple-700">$0.00 FREE!*</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 8);
  const crazyDeals = PRODUCTS.filter((p) => p.crazyDeal);

  return (
    <div className="w-full max-w-[1200px] mx-auto bg-white shadow-2xl overflow-hidden rounded-b-2xl">
      <Header activeNav="circular" />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #D02027 0%, #7A1015 100%)' }}>
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        />
        <div className="absolute right-0 top-0 bottom-0 w-2/5 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-white/[0.04] -skew-x-12 translate-x-1/3" />
        </div>

        <div className="relative z-10 px-12 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
            <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
            New deals added every week
          </div>

          {/* Crazy Deals hero callout */}
          <div className="inline-flex items-center gap-2 bg-purple-600/80 border border-purple-400/50 text-white px-5 py-2 rounded-full text-sm font-black mb-6 ml-3 shadow-lg">
            <Gift className="w-4 h-4 text-yellow-300" />
            🤪 Crazy Deals — Shop for Free!*
            <span className="bg-yellow-400 text-purple-900 text-[10px] font-black px-2 py-0.5 rounded-full">NEW</span>
          </div>

          <h1 className="text-5xl font-black text-white mb-4 leading-[1.05] tracking-tight">
            THIS WEEK'S<br />HOTTEST DEALS
          </h1>
          <p className="text-white/70 text-lg mb-10 max-w-md mx-auto">
            Incredible savings on food, home goods, health & beauty, and more — while supplies last.
          </p>

          {/* Stats strip */}
          <div className="flex items-center justify-center gap-10 mb-10 flex-wrap">
            {[
              { value: '200+', label: 'Deals This Week' },
              { value: 'Up to 70%', label: 'Off Regular Prices' },
              { value: '130+', label: 'Locations' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-black text-white leading-none">{value}</div>
                <div className="text-white/55 text-xs uppercase tracking-wider mt-1">{label}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button className="bg-white text-[#D02027] font-black px-8 py-3.5 text-sm hover:bg-gray-50 transition-colors flex items-center gap-2 shadow-xl rounded-sm">
              <Tag className="w-4 h-4" />
              VIEW WEEKLY CIRCULAR
            </button>
            <button className="bg-purple-600 border-2 border-purple-400 text-white font-black px-8 py-3.5 text-sm hover:bg-purple-700 transition-colors flex items-center gap-2 rounded-sm shadow-lg">
              <Gift className="w-4 h-4 text-yellow-300" />
              🤪 CRAZY DEALS
            </button>
            <button className="border-2 border-white/50 text-white font-bold px-8 py-3.5 text-sm hover:bg-white/10 transition-colors flex items-center gap-2 rounded-sm">
              <MapPin className="w-4 h-4" />
              FIND A STORE
            </button>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <div className="bg-[#1B2A47] px-8 py-3.5">
        <div className="flex gap-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {/* Crazy Deals pinned first */}
          <button className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-purple-600/80 hover:bg-purple-600 text-white text-sm font-black rounded-full transition-all duration-200 border border-purple-400/50">
            <Gift className="w-3.5 h-3.5 text-yellow-300" />
            <span>Crazy Deals</span>
            <span className="bg-yellow-400 text-purple-900 text-[9px] font-black px-1.5 py-0.5 rounded-full leading-none">FREE*</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-2 text-white/65 hover:text-white hover:bg-white/10 text-sm font-medium rounded-full transition-all duration-200"
            >
              <span>{cat.emoji}</span>
              <span>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── CRAZY DEALS SECTION ── */}
      <section className="mx-8 my-10 rounded-3xl overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #4C1D95 0%, #2E1065 100%)' }}>
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />
        {/* Decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-purple-400/20 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 px-8 py-8">
          {/* Header row */}
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-purple-900 px-3 py-1 rounded-full text-xs font-black mb-3 shadow-md">
                <Gift className="w-3 h-3" /> EXCLUSIVE PROMOTION
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight leading-none">
                🤪 CRAZY DEALS
              </h2>
              <p className="text-purple-200 text-sm mt-2">
                Buy the product · Get the price back as a gift card ·{' '}
                <span className="text-yellow-300 font-black">Shop for FREE!*</span>
              </p>
            </div>
            <button className="flex items-center gap-1.5 text-purple-200 font-bold text-sm hover:text-white transition-colors">
              See all Crazy Deals <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* How it works strip */}
          <div className="flex items-center gap-3 mb-6 bg-white/10 rounded-2xl px-5 py-3 border border-white/10">
            {[
              { step: '1', text: 'Buy the product at the listed price' },
              { step: '→', text: '' },
              { step: '2', text: 'Receive a gift card for the same amount' },
              { step: '→', text: '' },
              { step: '3', text: 'Your net cost = $0.00 · Shop for Free!*' },
            ].map(({ step, text }, i) =>
              step === '→' ? (
                <ChevronRight key={i} className="w-4 h-4 text-purple-300 flex-shrink-0" />
              ) : (
                <div key={i} className="flex items-center gap-2 flex-1">
                  <div className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs font-black flex items-center justify-center flex-shrink-0">
                    {step}
                  </div>
                  <span className="text-xs text-purple-100 font-medium leading-tight">{text}</span>
                </div>
              )
            )}
          </div>

          {/* Crazy deal product cards */}
          <div className="grid grid-cols-4 gap-4">
            {crazyDeals.map((product) => (
              <CrazyDealCard key={product.id} product={product} />
            ))}
          </div>

          {/* CTA + fine print */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-purple-400/70 text-[10px] max-w-lg">
              *Gift card valid starting the next business day. Not valid on other Crazy Deals, Insider Exclusive Deals, gift cards, alcohol, or storewide promotions. While supplies last.
            </p>
            <button className="flex-shrink-0 flex items-center gap-2 bg-yellow-400 text-purple-900 font-black px-6 py-3 rounded-xl hover:bg-yellow-300 transition-colors text-sm shadow-lg ml-4">
              <Gift className="w-4 h-4" />
              SEE ALL CRAZY DEALS
            </button>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="px-8 py-4 pb-10">
        <div className="flex items-end justify-between mb-7">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <TrendingUp className="w-4 h-4 text-[#D02027]" />
              <span className="text-xs font-black uppercase tracking-widest text-[#D02027]">This Week Only</span>
            </div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">FEATURED DEALS</h2>
            <p className="text-sm text-gray-400 mt-0.5">Limited quantities — shop while supplies last</p>
          </div>
          <button className="flex items-center gap-1 text-[#D02027] font-bold text-sm hover:underline">
            View all deals <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <button className="border-2 border-[#D02027] text-[#D02027] font-black px-12 py-3.5 text-sm hover:bg-[#D02027] hover:text-white transition-colors inline-flex items-center gap-2 rounded-sm">
            <ShoppingBag className="w-4 h-4" />
            VIEW ALL DEALS
          </button>
        </div>
      </section>

      {/* Category promo banners */}
      <section className="px-8 pb-12">
        <div className="grid grid-cols-3 gap-5">
          {[
            { label: 'Food & Snacks',     sub: 'Up to 60% off',   emoji: '🥫', bg: '#FEF3C7', accent: '#92400E' },
            { label: 'Cleaning Supplies', sub: 'Closeout prices',  emoji: '🧹', bg: '#EFF6FF', accent: '#1E40AF' },
            { label: 'Health & Beauty',   sub: 'Save big today',   emoji: '💊', bg: '#FDF4FF', accent: '#7E22CE' },
          ].map(({ label, sub, emoji, bg, accent }) => (
            <div
              key={label}
              className="group p-6 flex items-center justify-between cursor-pointer hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden"
              style={{ backgroundColor: bg }}
            >
              <div>
                <p className="text-xs font-black uppercase tracking-widest mb-1.5" style={{ color: accent }}>
                  New Arrivals
                </p>
                <h3 className="text-lg font-black text-gray-900 leading-tight">{label}</h3>
                <p className="text-sm text-gray-600 mt-1">{sub}</p>
                <div className="mt-3 flex items-center gap-1 text-xs font-bold" style={{ color: accent }}>
                  Shop now
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              <span className="text-6xl select-none transform group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                {emoji}
              </span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
