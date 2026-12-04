import { memo, startTransition, useState } from 'react';
import { Bookmark, Check, Info, Play, BookOpen, Star } from 'lucide-react';
import { MediaTitle } from '../types/media';

interface HeroSpotlightProps {
  titles: MediaTitle[];
  isInLibrary: (id: string) => boolean;
  onToggleLibrary: (id: string) => void;
  onWatchOrRead: (item: MediaTitle) => void;
  onOpenDetail: (id: string) => void;
}

export const HeroSpotlight = memo(function HeroSpotlight({
  titles,
  isInLibrary,
  onToggleLibrary,
  onWatchOrRead,
  onOpenDetail,
}: HeroSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = titles[activeIndex] ?? titles[0];

  if (!current) return null;

  const saved = isInLibrary(current.id);
  const statusLabel =
    current.status === 'ongoing'
      ? current.type === 'anime'
        ? 'يُعرض حالياً'
        : 'يُنشر حالياً'
      : current.status === 'completed'
      ? 'مكتمل'
      : 'قادم قريباً';

  return (
    <section
      aria-label="العمل المميز"
      className="relative w-full min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] flex items-end overflow-hidden border-b border-white/[0.07]"
    >
      {/* Background Backdrop Image */}
      <div className="absolute inset-0 bg-[#07080C]">
        {current.bannerImage && (
          <img
            key={current.id}
            src={current.bannerImage}
            alt={current.titleAr}
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-75 transition-opacity duration-300 ease-out"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#07080C] via-[#07080C]/65 to-[#07080C]/20" />
        <div className="absolute inset-0 bg-gradient-to-l from-[#07080C]/95 via-[#07080C]/55 to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:pb-14">
        <div className="max-w-2xl space-y-4">
          {/* Editorial Spotlight Kicker */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#A1A6B8] tabular-nums">
            <span className="text-[#F59E0B] font-semibold">اختيار المحررين</span>
            <span aria-hidden="true">·</span>
            <span>{current.formatLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{current.year}</span>
            <span aria-hidden="true">·</span>
            <span>{statusLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#F59E0B] font-semibold">
              <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>{current.rating.toFixed(1)}</span>
            </span>
          </div>

          {/* Multi-language Title Lockup: Arabic, English, Japanese (Romaji + Native) */}
          <div className="space-y-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.2] text-balance">
              {current.titleAr}
            </h1>
            <p className="text-sm sm:text-base text-[#A1A6B8] font-medium tracking-wide">
              {current.titleEn} · {current.titleJp.romaji} · {current.titleJp.native}
            </p>
          </div>

          {/* Synopsis */}
          <p className="text-sm sm:text-base text-[#D1D5E0] leading-relaxed line-clamp-3 max-w-xl">
            {current.synopsis}
          </p>

          {/* Clean Unboxed Genre Metadata */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A6B8]">
            {current.genres.map((genre, idx) => (
              <span key={genre} className="inline-flex items-center gap-2">
                <span>{genre}</span>
                {idx < current.genres.length - 1 && (
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onWatchOrRead(current)}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#E11D48] hover:bg-[#FF2E54] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF2E54]"
            >
              {current.type === 'anime' ? (
                <>
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>عرض الحلقات</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>عرض الفصول</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleLibrary(current.id)}
              className={`min-h-[46px] px-5 py-2.5 rounded-xl border text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                saved
                  ? 'bg-white/15 border-white/25 text-white'
                  : 'bg-[#0F111A] hover:bg-[#161926] border-white/[0.12] text-[#F4F4F6]'
              }`}
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>في مكتبتي</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                  <span>إضافة للمكتبة</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenDetail(current.id)}
              className="min-h-[46px] px-4 py-2.5 rounded-xl bg-transparent hover:bg-white/[0.06] text-sm font-medium text-[#A1A6B8] hover:text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Info className="w-4 h-4" aria-hidden="true" />
              <span>التفاصيل الكاملة</span>
            </button>
          </div>
        </div>

        {/* GPU-Only Featured Switcher (transform scaleX, no width animation) */}
        {titles.length > 1 && (
          <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="الأعمال المميزة">
            {titles.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={item.titleAr}
                  onClick={() => startTransition(() => setActiveIndex(idx))}
                  className="py-2 px-0.5 cursor-pointer group"
                >
                  <span
                    className={`block w-7 h-1.5 rounded-full origin-center transition-transform duration-200 ease-out ${
                      isSelected
                        ? 'bg-[#E11D48] scale-x-100'
                        : 'bg-white/25 group-hover:bg-white/45 scale-x-50'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
});
