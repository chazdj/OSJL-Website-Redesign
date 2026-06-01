import { useState } from 'react';
import { SlidersHorizontal, ChevronDown, X, ShoppingCart, Gift } from 'lucide-react';
import MobileHeader from '../../shared/MobileHeader';
import { PRODUCTS, CATEGORIES, type Product } from '../../../data/products';

const BADGE_CONFIG: Record<string, { bg: string; label: string }> = {
  hot:     { bg: 'bg-[#D02027] text-white',  label: '🔥 HOT'     },
  limited: { bg: 'bg-orange-500 text-white',  label: '⏱ LIMITED' },
  new:     { bg: 'bg-blue-600 text-white',    label: '✨ NEW'     },
};

const CRAZY_DEAL_FILTER = '🤪 Crazy Deals';

function MobileProductCard({ product }: { product: Product }) {
  const savings = Math.round((1 - product.salePrice / product.regularPrice) * 100);
  const badge = product.badge ? BADGE_CONFIG[product.badge] : null;

  return (
    <div className={`group rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer bg-white ${
      product.crazyDeal ? 'border-2 border-purple-200 hover:border-purple-400' : 'border border-gray-100 hover:border-red-100'
    }`}>
      <div className="relative overflow-hidden" style={{ backgroundColor: product.bg }}>
        <div className="aspect-square flex items-center justify-center">
          <span className="text-5xl select-none group-hover:scale-110 transition-transform duration-300">{product.emoji}</span>
        </div>
        {product.crazyDeal ? (
          <span className="absolute top-2 left-2 bg-purple-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full flex items-center gap-0.5">
            <Gift className="w-2 h-2" /> FREE*
          </span>
        ) : badge ? (
          <span className={`absolute top-2 left-2 ${badge.bg} text-[9px] font-black px-2 py-0.5 rounded-full`}>
            {badge.label}
          </span>
        ) : null}
      </div>
      <div className="p-3">
        <p className="text-[9px] uppercase tracking-widest text-gray-400 font-medium mb-0.5">{product.category}</p>
        <h3 className={`text-xs font-semibold mb-2.5 leading-snug line-clamp-2 transition-colors ${
          product.crazyDeal ? 'text-gray-900 group-hover:text-purple-700' : 'text-gray-900 group-hover:text-[#D02027]'
        }`}>
          {product.name}
        </h3>
        {product.crazyDeal && product.giftCardValue ? (
          <div className="bg-purple-50 rounded-lg p-2 mb-2.5 space-y-0.5">
            <div className="flex justify-between text-[10px]">
              <span className="text-purple-400">Pay</span>
              <span className="font-black text-gray-900">${product.salePrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-purple-400">GC back</span>
              <span className="font-black text-green-600">+${product.giftCardValue.toFixed(2)}</span>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between mb-2.5">
            <div>
              <span className="text-base font-black text-[#D02027]">${product.salePrice.toFixed(2)}</span>
              <span className="text-[10px] text-gray-400 line-through ml-1">${product.regularPrice.toFixed(2)}</span>
            </div>
            <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 font-bold rounded-full">{savings}%</span>
          </div>
        )}
        <button className={`w-full py-2 text-[11px] font-black transition-all rounded-lg ${
          product.crazyDeal
            ? 'bg-purple-600 text-yellow-300 hover:bg-purple-700'
            : 'bg-gray-50 hover:bg-[#D02027] hover:text-white text-gray-600 border border-gray-100 hover:border-[#D02027]'
        }`}>
          {product.crazyDeal ? '🤪 SHOP FREE' : 'VIEW DEAL'}
        </button>
      </div>
    </div>
  );
}

export default function MobileDealsPage() {
  const [activeCategories, setActiveCategories] = useState<string[]>(['Food & Beverage']);
  const [filterOpen, setFilterOpen] = useState(false);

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
    <div className="w-[375px] mx-auto bg-white shadow-2xl overflow-hidden rounded-b-2xl">
      <MobileHeader />

      {/* Page title */}
      <div className="px-4 py-4 bg-gray-50 border-b border-gray-100">
        <h1 className="text-xl font-black text-gray-900 tracking-tight">WEEKLY DEALS</h1>
        <p className="text-xs text-gray-400 mt-0.5">New savings added every week</p>
      </div>

      {/* Crazy Deals quick filter */}
      <button
        onClick={() => toggleCategory(CRAZY_DEAL_FILTER)}
        className={`mx-4 mt-3 w-[calc(100%-2rem)] flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all ${
          showOnlyCrazy
            ? 'bg-purple-600 border-purple-600 text-white shadow-lg'
            : 'bg-purple-50 border-purple-200 text-purple-700 hover:border-purple-400'
        }`}
      >
        <Gift className={`w-5 h-5 flex-shrink-0 ${showOnlyCrazy ? 'text-yellow-300' : 'text-purple-500'}`} />
        <div className="text-left flex-1">
          <div className="text-xs font-black leading-none">🤪 CRAZY DEALS ONLY</div>
          <div className={`text-[10px] mt-0.5 font-semibold ${showOnlyCrazy ? 'text-yellow-300' : 'text-purple-400'}`}>
            Buy it · Get the price back as a gift card · Shop Free!*
          </div>
        </div>
        {showOnlyCrazy && <X className="w-4 h-4 text-white/70 flex-shrink-0" />}
      </button>

      {/* Filter + Sort bar */}
      <div className="px-4 py-3 border-b border-gray-100 flex gap-2.5 mt-3">
        <button
          onClick={() => setFilterOpen((v) => !v)}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-black rounded-xl transition-all ${
            filterOpen || activeCategories.length > 0
              ? 'bg-[#D02027] text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          FILTER {activeCategories.length > 0 && `(${activeCategories.length})`}
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-700 py-2.5 text-xs font-bold rounded-xl hover:border-gray-400 transition-colors">
          SORT BY <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Filter drawer */}
      {filterOpen && (
        <div className="bg-gray-50 border-b border-gray-100 px-4 py-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Department</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => toggleCategory(CRAZY_DEAL_FILTER)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-black rounded-full border-2 transition-all ${
                showOnlyCrazy
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-purple-50 text-purple-700 border-purple-300 hover:border-purple-500'
              }`}
            >
              <Gift className="w-3 h-3" /> 🤪 Crazy Deals
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => toggleCategory(cat.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                  activeCategories.includes(cat.name)
                    ? 'bg-[#D02027] text-white border-[#D02027] shadow-sm'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-[#D02027]'
                }`}
              >
                {cat.emoji} {cat.name}
              </button>
            ))}
          </div>
          <button
            onClick={() => setFilterOpen(false)}
            className="mt-4 w-full py-2.5 bg-[#1B2A47] text-white text-xs font-black rounded-xl"
          >
            APPLY FILTERS
          </button>
        </div>
      )}

      {/* Active filter chips */}
      {activeCategories.length > 0 && (
        <div className="px-4 py-2.5 border-b border-gray-100 flex flex-wrap gap-2">
          {activeCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className="flex items-center gap-1 px-2.5 py-1 bg-[#D02027] text-white text-[10px] font-bold rounded-full"
            >
              {cat} <X className="w-2.5 h-2.5" />
            </button>
          ))}
          <button onClick={() => setActiveCategories([])} className="text-[10px] text-gray-400 underline self-center">
            Clear all
          </button>
        </div>
      )}

      {/* Results count */}
      <div className="px-4 py-2 border-b border-gray-50 bg-gray-50/50">
        <p className="text-xs text-gray-500">
          <span className="font-black text-gray-900">{filtered.length}</span> deals found
        </p>
      </div>

      {/* Product grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((product) => (
            <MobileProductCard key={product.id} product={product} />
          ))}
        </div>

        <button className="mt-5 w-full py-3 rounded-xl border-2 border-gray-200 text-xs font-black text-gray-500 hover:border-[#D02027] hover:text-[#D02027] transition-colors">
          LOAD MORE DEALS
        </button>
      </div>

      {/* Sticky bottom CTA */}
      <div className="sticky bottom-0 px-4 py-3 bg-white/90 backdrop-blur-sm border-t border-gray-100 shadow-lg">
        <button className="w-full flex items-center justify-center gap-2 bg-[#D02027] text-white py-3.5 text-sm font-black hover:bg-[#A8191E] transition-colors rounded-xl shadow-md">
          <ShoppingCart className="w-4 h-4" />
          VIEW CART (0)
        </button>
      </div>
    </div>
  );
}
