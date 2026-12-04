import { Bookmark, Compass, Film, Home, Search } from 'lucide-react';
import { AppView } from '../types/media';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
}

const NAV_LINKS: { id: AppView; label: string }[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'explore', label: 'استكشف' },
  { id: 'anime', label: 'الأنمي' },
  { id: 'manga', label: 'المانجا' },
  { id: 'library', label: 'مكتبتي' },
];

export function Navbar({ currentView, onNavigate, onOpenSearch }: NavbarProps) {
  return (
    <>
      {/* Desktop & Mobile Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-12 md:h-16 w-full bg-[#07080C]/85 backdrop-blur-xl border-b border-white/[0.07]">
        <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single line, clean typography) */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-lg md:text-xl font-bold tracking-tight text-white hover:text-[#FF2E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48]"
            aria-label="العودة إلى الرئيسية - كوريناي"
          >
            كوريناي
          </button>

          {/* Zone 2: Primary Desktop Navigation Links */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E11D48] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#A1A6B8] hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full transition-opacity duration-200 ${
                      isActive ? 'bg-[#E11D48] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="البحث في الدليل"
              className="min-h-[40px] md:min-h-[40px] min-w-[44px] md:px-4 md:py-2 flex items-center justify-center gap-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.07] text-sm font-medium text-[#F4F4F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
            >
              <Search className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
              <span className="hidden md:inline">بحث سريع</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Navigation (56px height, total sticky mobile height = 104px < 15% vh) */}
      <nav
        aria-label="التنقل السريع للجوال"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#07080C]/92 backdrop-blur-xl border-t border-white/[0.07] grid grid-cols-4 items-center px-2"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            currentView === 'home' ? 'text-[#FF2E54]' : 'text-[#A1A6B8]'
          }`}
        >
          <Home className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">الرئيسية</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('explore')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            currentView === 'explore' ? 'text-[#FF2E54]' : 'text-[#A1A6B8]'
          }`}
        >
          <Compass className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">استكشف</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('anime')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            currentView === 'anime' || currentView === 'manga' ? 'text-[#FF2E54]' : 'text-[#A1A6B8]'
          }`}
        >
          <Film className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">الأعمال</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('library')}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            currentView === 'library' ? 'text-[#FF2E54]' : 'text-[#A1A6B8]'
          }`}
        >
          <Bookmark className="w-5 h-5" aria-hidden="true" />
          <span className="text-[11px] font-medium whitespace-nowrap">مكتبتي</span>
        </button>
      </nav>
    </>
  );
}
