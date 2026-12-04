import { memo, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MediaTitle } from '../types/media';
import { MediaCard } from './MediaCard';

interface ShelfRowProps {
  title: string;
  subtitle?: string;
  items: MediaTitle[];
  onSelect: (id: string) => void;
  onViewAll?: () => void;
  progressMap?: Record<string, { label: string; percent: number }>;
}

export const ShelfRow = memo(function ShelfRow({
  title,
  subtitle,
  items,
  onSelect,
  onViewAll,
  progressMap,
}: ShelfRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByDirection = useCallback((direction: 'next' | 'prev') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'next' ? -340 : 340;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white">{title}</h2>
          {subtitle && <p className="text-xs sm:text-sm text-[#A1A6B8] mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="text-xs sm:text-sm font-medium text-[#A1A6B8] hover:text-white transition-colors px-2 py-1 whitespace-nowrap cursor-pointer"
            >
              عرض الكل
            </button>
          )}
          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByDirection('prev')}
              aria-label="السابق"
              className="w-9 h-9 rounded-lg bg-[#0F111A] hover:bg-[#161926] border border-white/[0.07] flex items-center justify-center text-[#A1A6B8] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('next')}
              aria-label="التالي"
              className="w-9 h-9 rounded-lg bg-[#0F111A] hover:bg-[#161926] border border-white/[0.07] flex items-center justify-center text-[#A1A6B8] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto no-scrollbar pb-2 carousel-track"
      >
        {items.map((item) => {
          const progress = progressMap?.[item.id];
          return (
            <div
              key={item.id}
              className="w-[46%] sm:w-[30%] md:w-[23%] lg:w-[19%] shrink-0 snap-start"
            >
              <MediaCard
                item={item}
                onSelect={onSelect}
                progressLabel={progress?.label}
                progressPercent={progress?.percent}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
});
