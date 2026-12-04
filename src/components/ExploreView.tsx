import { startTransition, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { ALL_GENRES, MEDIA_CATALOG } from '../data/mockData';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { MediaStatus, MediaType, SortOption } from '../types/media';
import { MediaCard } from './MediaCard';

interface ExploreViewProps {
  initialType?: 'all' | MediaType;
  initialSort?: SortOption;
  initialGenre?: string;
  autoFocusSearch?: boolean;
  onSelectTitle: (id: string) => void;
}

export function ExploreView({
  initialType = 'all',
  initialSort = 'popularity',
  initialGenre = 'الكل',
  autoFocusSearch = false,
  onSelectTitle,
}: ExploreViewProps) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<'all' | MediaType>(initialType);
  const [status, setStatus] = useState<'all' | MediaStatus>('all');
  const [genre, setGenre] = useState<string>(initialGenre);
  const [sort, setSort] = useState<SortOption>(initialSort);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const debouncedQuery = useDebouncedValue(query, 150);

  useEffect(() => {
    setType(initialType);
  }, [initialType]);

  useEffect(() => {
    setSort(initialSort);
  }, [initialSort]);

  useEffect(() => {
    if (initialGenre) setGenre(initialGenre);
  }, [initialGenre]);

  useEffect(() => {
    if (autoFocusSearch) {
      searchInputRef.current?.focus();
    }
  }, [autoFocusSearch]);

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    const filtered = MEDIA_CATALOG.filter((item) => {
      if (type !== 'all' && item.type !== type) return false;
      if (status !== 'all' && item.status !== status) return false;
      if (genre && genre !== 'الكل' && !item.genres.includes(genre)) {
        return false;
      }

      if (q.length > 0) {
        const haystack = [
          item.titleAr,
          item.titleEn,
          item.titleRomaji,
          item.titleJp.native,
          item.creatorOrStudio,
          ...item.genres,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'newest') return b.year - a.year || b.rating - a.rating;
      return a.popularityRank - b.popularityRank;
    });
  }, [debouncedQuery, type, status, genre, sort]);

  const handleTypeChange = useCallback((next: 'all' | MediaType) => {
    startTransition(() => setType(next));
  }, []);

  const handleStatusChange = useCallback((next: 'all' | MediaStatus) => {
    startTransition(() => setStatus(next));
  }, []);

  const handleSortChange = useCallback((next: SortOption) => {
    startTransition(() => setSort(next));
  }, []);

  const handleGenreChange = useCallback((next: string) => {
    startTransition(() => setGenre(next));
  }, []);

  const resetFilters = useCallback(() => {
    setQuery('');
    startTransition(() => {
      setType('all');
      setStatus('all');
      setGenre('الكل');
      setSort('popularity');
    });
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Header & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">استكشف الدليل</h1>
            <p className="text-sm text-[#A1A6B8] mt-1">
              ابحث بالعربية أو الإنجليزية أو اليابانية عبر مكتبة الأنمي والمانجا
            </p>
          </div>
          <span className="text-xs sm:text-sm text-[#A1A6B8] tabular-nums">
            {results.length} عمل متاح
          </span>
        </div>

        <div className="relative">
          <Search
            className="w-5 h-5 text-[#A1A6B8] absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالعربية أو الإنجليزية أو اليابانية (مثال: نصل القيقب، Crimson، 茜の紅葉刃)..."
            aria-label="البحث عن الأنمي والمانجا"
            className="w-full h-12 sm:h-13 ps-12 pe-12 rounded-xl bg-[#0F111A] border border-white/[0.08] focus:border-[#E11D48] focus:outline-none text-sm sm:text-base text-white placeholder:text-[#6C7287] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="مسح البحث"
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#A1A6B8] hover:text-white absolute end-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Filter Controls */}
      <div className="space-y-4 border-b border-white/[0.07] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex p-1 rounded-xl bg-[#0F111A] border border-white/[0.07]">
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'anime', label: 'أنمي' },
                  { id: 'manga', label: 'مانجا' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleTypeChange(opt.id)}
                  className={`min-h-[36px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    type === opt.id
                      ? 'bg-[#E11D48] text-white'
                      : 'text-[#A1A6B8] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#0F111A] border border-white/[0.07]">
              {(
                [
                  { id: 'all', label: 'كل الحالات' },
                  { id: 'ongoing', label: 'مستمر' },
                  { id: 'completed', label: 'مكتمل' },
                  { id: 'upcoming', label: 'قادم' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleStatusChange(opt.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    status === opt.id
                      ? 'bg-white/15 text-white'
                      : 'text-[#A1A6B8] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#6C7287]">الترتيب:</span>
            <div className="inline-flex p-1 rounded-xl bg-[#0F111A] border border-white/[0.07]">
              {(
                [
                  { id: 'popularity', label: 'الأكثر شعبية' },
                  { id: 'rating', label: 'الأعلى تقييماً' },
                  { id: 'newest', label: 'الأحدث' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSortChange(opt.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    sort === opt.id
                      ? 'bg-white/15 text-white'
                      : 'text-[#A1A6B8] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Genre Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 carousel-track">
          {ALL_GENRES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => handleGenreChange(g)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                genre === g
                  ? 'bg-[#E11D48]/15 border-[#E11D48] text-white'
                  : 'bg-[#0F111A] border-white/[0.07] text-[#A1A6B8] hover:text-white hover:border-white/20'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog Results Grid */}
      {results.length === 0 ? (
        <div className="py-16 px-4 text-center rounded-2xl bg-[#0F111A] border border-white/[0.07] space-y-4">
          <p className="text-lg font-semibold text-white">لم يتم العثور على نتائج مطابقة</p>
          <p className="text-sm text-[#A1A6B8] max-w-md mx-auto">
            جرّب البحث باسم آخر باللغة العربية أو الإنجليزية أو اليابانية، أو أعد تعيين عوامل التصفية.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#E11D48] hover:bg-[#FF2E54] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>إعادة تعيين التصفية</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {results.map((item) => (
            <MediaCard key={item.id} item={item} onSelect={onSelectTitle} />
          ))}
        </div>
      )}
    </div>
  );
}
