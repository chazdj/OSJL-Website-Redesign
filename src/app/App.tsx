import { useState } from 'react';
import HomePage from './components/pages/desktop/HomePage';
import DealsPage from './components/pages/desktop/DealsPage';
import StoreLocatorPage from './components/pages/desktop/StoreLocatorPage';
import MobileHomePage from './components/pages/mobile/MobileHomePage';
import MobileDealsPage from './components/pages/mobile/MobileDealsPage';
import MobileStoreLocatorPage from './components/pages/mobile/MobileStoreLocatorPage';
import { Monitor, Smartphone } from 'lucide-react';

type Page = 'home' | 'deals' | 'locator';
type ViewMode = 'desktop' | 'mobile';

export default function App() {
  const [activePage, setActivePage] = useState<Page>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Nav chrome */}
      <div className="max-w-[1200px] mx-auto mb-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="font-mono text-lg font-semibold text-gray-800">Ocean State Job Lot — Hi-Fi Designs</h1>

              {/* Device Toggle */}
              <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('desktop')}
                  className={`px-3 py-2 rounded-lg font-mono text-sm transition-all flex items-center gap-2 ${
                    viewMode === 'desktop'
                      ? 'bg-white text-gray-900 shadow-sm font-semibold'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  Desktop
                </button>
                <button
                  onClick={() => setViewMode('mobile')}
                  className={`px-3 py-2 rounded-lg font-mono text-sm transition-all flex items-center gap-2 ${
                    viewMode === 'mobile'
                      ? 'bg-white text-gray-900 shadow-sm font-semibold'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  Mobile
                </button>
              </div>
            </div>

            {/* Page Navigation */}
            <div className="flex gap-2">
              {([
                { key: 'home',   label: 'Home Page'     },
                { key: 'deals',  label: 'Deals Page'    },
                { key: 'locator', label: 'Store Locator' },
              ] as { key: Page; label: string }[]).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActivePage(key)}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-all ${
                    activePage === key
                      ? 'bg-[#D02027] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="mb-8 flex justify-center">
        {viewMode === 'desktop' ? (
          <>
            {activePage === 'home'    && <HomePage />}
            {activePage === 'deals'   && <DealsPage />}
            {activePage === 'locator' && <StoreLocatorPage />}
          </>
        ) : (
          <>
            {activePage === 'home'    && <MobileHomePage />}
            {activePage === 'deals'   && <MobileDealsPage />}
            {activePage === 'locator' && <MobileStoreLocatorPage />}
          </>
        )}
      </div>

      {/* Design Notes */}
      <div className="max-w-[1200px] mx-auto bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
        <h2 className="font-mono text-sm font-bold mb-3 text-yellow-800">📋 DESIGN NOTES</h2>
        <div className="space-y-2 text-sm text-yellow-900">
          <p><strong>Problem Statement:</strong> Current OSJL website is cluttered and difficult to navigate.</p>
          <p><strong>Goals:</strong> Make weekly deals prominent · Simplify navigation · Improve mobile experience</p>
          <p><strong>Key Improvements:</strong> Hero stats strip · Rounded cards with hover overlays · Sticky deals sidebar · Polished mobile store locator</p>
          <p><strong>Mobile Focus:</strong> Pill-style filters · Rounded CTAs · Touch-friendly spacing · Full store locator with map view</p>
        </div>
      </div>
    </div>
  );
}
