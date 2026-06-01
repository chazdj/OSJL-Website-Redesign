import { useState } from 'react';
import { Filter, Grid3x3, List, X, ChevronDown, Gift } from 'lucide-react';
import Header from '../../shared/Header';
import Footer from '../../shared/Footer';
import { PRODUCTS, CATEGORIES, type Product } from '../../../data/products';

const PRICE_RANGES = ['Under $3', '$3 – $6', '$6 – $10', '$10+'];
const SORT_OPTIONS = ['Best Deals', 'Price: Low to High', 'Price: High to Low', '% Savings'];

const BADGE_CONFIG: Record<string, { bg: string; label: string }> = {
  hot:     { bg: 'bg-[#D02027] text-white',  label: '🔥 HOT'     },
  limited: { bg: 'bg-orange-500 text-white',  label: '⏱ LIMITED' },
  new:     { bg: 'bg-blue-600 text-white',    label: '✨ NEW'     },
};

const CRAZY_DEAL_FILTER = '🤪 Crazy Deals';

function ProductCard({ product }: { product: Product }) {
  const savings = Math.round((1 - product.salePrice / product.regularPrice) * 100);
  const badge = product.badge ? BADGE_CONFIG[product.badge] : null;

  return (
    <div className={`group rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white relative ${
      product.crazyDeal ? 'border-2 border-purple-200 hover:border-purple-400' : 'border border-gray-100 hover:border-red-100'
    }`}>
      <div className="relative overflow-hidden" style={{ backgroundColor: product.bg }}>
        <div className="aspect-[4/3] flex items-center justify-center">
          <span className="text-6xl select-none transform group-hover:scale-110 transition-transform duration-500">
            {product.emoji}
          </span>
        </div>
        {product.crazyDeal ? (
          <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1">
            <Gift className="w-2.5 h-2.5" /> CRAZY DEAL
          </span>
        ) : badge ? (
          <span className={`absolute top-3 left-3 ${badge.bg} text-[10px] font-black px-2.5 py-1 rounded-full shadow-sm`}>
            {badge.label}
          </span>
        ) : null}
        <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300`}>
          <button className={`w-full py-2 font-black text-xs rounded transition-colors ${
            product.crazyDeal ? 'bg-purple-600 text-white hover:bg-purple-700' : 'bg-white text-[#D02027] hover:bg-[#D02027] hover:text-white'
          }`}>
            {product.crazyDeal ? '🤪 SHOP FOR FREE →' : 'VIEW DEAL →'}
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-medium">{product.category}</p>
        <h3 className={`text-sm font-semibold mb-3 line-clamp-2 leading-snug transition-colors ${
          product.crazyDeal ? 'text-gray-900 group-hover:text-purple-700' : 'text-gray-900 group-hover:text-[#D02027]'
        }`}>
          {product.name}
        </h3>
        {product.crazyDeal && product.giftCardValue ? (
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-2 space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-purple-400 font-semibold">Pay</span>
              <span className="font-black text-gray-900">${product.salePrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-purple-400 font-semibold">Gift card back</span>
              <span className="font-black text-green-600">+${product.giftCardValue.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-center gap-1 bg-purple-600 rounded-lg py-1 mt-1">
              <Gift className="w-2.5 h-2.5 text-yellow-300" />
              <span className="text-[10px] font-black text-yellow-300">SHOP FOR FREE!*</span>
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

function ProductListRow({ product }: { product: Product }) {
  const savings = Math.round((1 - product.salePrice / product.regularPrice) * 100);
  const badge = product.badge ? BADGE_CONFIG[product.badge] : null;

  return (
    <div className="group flex gap-5 p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300 cursor-pointer bg-white">
      <div className="relative w-28 h-24 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center" style={{ backgroundColor: product.bg }}>
        <span className="text-4xl select-none group-hover:scale-110 transition-transform duration-300">{product.emoji}</span>
        {badge && (
          <span className={`absolute top-1.5 left-1.5 ${badge.bg} text-[9px] font-black px-2 py-0.5 rounded-full`}>
            {badge.label}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 font-medium">{product.category}</p>
          <h3 className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-[#D02027] transition-colors">{product.name}</h3>
        </div>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xl font-black text-[#D02027]">${product.salePrice.toFixed(2)}</span>
          <span className="text-xs text-gray-400 line-through">${product.regularPrice.toFixed(2)}</span>
          <span className="bg-green-50 text-green-700 border border-green-200 text-[11px] font-bold px-2 py-0.5 rounded-full">{savings}% OFF</span>
        </div>
      </div>
      <div className="flex-shrink-0 flex items-center">
        <button className="px-5 py-2 bg-[#D02027] text-white font-black text-xs rounded hover:bg-[#A8191E] transition-colors opacity-0 group-hover:opacity-100">
          VIEW DEAL
        </button>
      </div>
    </div>
  );
}

export default function DealsPage() {
  const [activeCategories, setActiveCategories] = useState<string[]>(['Food & Beverage']);
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [sortOpen, setSortOpen] = useState(false);
  const [sortLabel, setSortLabel] = useState('Best Deals');

  const toggleCategory = (name: string) =>
    setActiveCategories((prev) => prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]);

  const showOnlyCrazy = activeCategories.includes(CRAZY_DEAL_FILTER);
  const categoryFilters = activeCategories.filter((c) => c !== CRAZY_DEAL_FILTER);

  const filtered = PRODUCTS.filter((p) => {
    const matchesCrazy = !showOnlyCrazy || p.crazyDeal;
    const matchesCategory = !categoryFilters.length || categoryFilters.includes(p.category);
    return matchesCrazy && matchesCategory;
  });

  return (
    <div className="w-full max-w-[1200px] mx-auto bg-white shadow-2xl overflow-hidden rounded-b-2xl">
      <Header activeNav="circular" />

      {/* Page title bar */}
      <div className="px-8 py-6 bg-gray-50 border-b border-gray-100">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">WEEKLY DEALS</h1>
        <p className="text-sm text-gray-400 mt-1">Incredible savings on top brands — in stores & online</p>
      </div>

      <div className="flex min-h-[600px]">
        {/* Sidebar */}
        <aside className="w-60 flex-shrink-0 border-r border-gray-100 p-6 space-y-7 sticky top-0 self-start max-h-screen overflow-auto">
          <div className="flex items-center gap-2 text-gray-800 font-black text-sm">
            <Filter className="w-4 h-4 text-[#D02027]" />
            FILTER BY
          </div>

          {/* Crazy Deals quick filter */}
          <button
            onClick={() => toggleCategory(CRAZY_DEAL_FILTER)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border-2 transition-all font-black text-sm ${
              activeCategories.includes(CRAZY_DEAL_FILTER)
                ? 'bg-purple-600 border-purple-600 text-white shadow-md'
                : 'bg-purple-50 border-purple-200 text-purple-700 hover:border-purple-400'
            }`}
          >
            <Gift className="w-4 h-4 flex-shrink-0" />
            <div className="text-left">
              <div className="text-xs leading-none">🤪 Crazy Deals</div>
              <div className={`text-[10px] font-semibold mt-0.5 ${activeCategories.includes(CRAZY_DEAL_FILTER) ? 'text-yellow-300' : 'text-purple-400'}`}>
                Shop for Free!*
              </div>
            </div>
          </button>

          {/* Categories */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Department</p>
            <div className="space-y-2.5">
              {CATEGORIES.map((cat) => (
                <label key={cat.name} className="flex items-center gap-2.5 cursor-pointer group">
                  <div
                    onClick={() => toggleCategory(cat.name)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      activeCategories.includes(cat.name)
                        ? 'bg-[#D02027] border-[#D02027]'
                        : 'border-gray-300 group-hover:border-[#D02027]'
                    }`}
                  >
                    {activeCategories.includes(cat.name) && (
                      <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span
                    onClick={() => toggleCategory(cat.name)}
                    className="text-sm text-gray-700 group-hover:text-[#D02027] transition-colors"
                  >
                    {cat.emoji} {cat.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Price Range</p>
            <div className="space-y-2">
              {PRICE_RANGES.map((range) => (
                <label key={range} className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-4 h-4 rounded-full border-2 border-gray-300 group-hover:border-[#D02027] transition-colors flex-shrink-0" />
                  <span className="text-sm text-gray-700 group-hover:text-[#D02027] transition-colors">{range}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Special offers */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Special Offers</p>
            <div className="space-y-2">
              {['🔥 Hot Deals', '⏱ Limited Time', '✨ New Arrivals'].map((badge) => (
                <label key={badge} className="flex items-center gap-2.5 cursor-pointer group">
                  <div className="w-4 h-4 rounded border-2 border-gray-300 group-hover:border-[#D02027] transition-colors flex-shrink-0" />
                  <span className="text-sm text-gray-700 group-hover:text-[#D02027] transition-colors">{badge}</span>
                </label>
              ))}
            </div>
          </div>

          <button className="w-full py-2 rounded border border-gray-200 text-xs font-bold text-gray-500 hover:border-[#D02027] hover:text-[#D02027] transition-colors">
            CLEAR ALL FILTERS
          </button>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <p className="text-sm text-gray-500">
                Showing <span className="font-black text-gray-900">{filtered.length}</span> deals
              </p>
              {activeCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className="flex items-center gap-1.5 px-3 py-1 bg-[#D02027] text-white text-xs font-semibold rounded-full hover:bg-[#A8191E] transition-colors"
                >
                  {cat} <X className="w-3 h-3" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen((v) => !v)}
                  className="flex items-center gap-2 text-xs border border-gray-200 px-3 py-1.5 text-gray-700 rounded hover:border-gray-400 transition-colors"
                >
                  Sort: {sortLabel}
                  <ChevronDown className={`w-3 h-3 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-10 min-w-[160px]">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => { setSortLabel(opt); setSortOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-xs hover:bg-gray-50 transition-colors ${sortLabel === opt ? 'font-bold text-[#D02027]' : 'text-gray-700'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Layout toggle */}
              <div className="flex gap-1 border border-gray-200 rounded p-0.5">
                <button
                  onClick={() => setLayout('grid')}
                  className={`p-1.5 rounded transition-colors ${layout === 'grid' ? 'bg-[#D02027] text-white' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayout('list')}
                  className={`p-1.5 rounded transition-colors ${layout === 'list' ? 'bg-[#D02027] text-white' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Products */}
          {layout === 'grid' ? (
            <div className="grid grid-cols-3 gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((product) => (
                <ProductListRow key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-2 mt-10">
            {['‹', '1', '2', '3', '4', '5', '›'].map((page, i) => (
              <button
                key={i}
                className={`w-9 h-9 text-sm font-bold rounded-lg transition-colors ${
                  page === '1'
                    ? 'bg-[#D02027] text-white shadow-md'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-[#D02027] hover:text-[#D02027]'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
