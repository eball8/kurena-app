import { memo, startTransition, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Mic,
  Play,
  Search,
  Star,
  User,
  X,
} from 'lucide-react';
import { HistoryEntry, LibraryStatus, MangaCoverVolume, MediaTitle } from '../types/media';
import { ArtworkCover } from './ArtworkCover';

interface TitleDetailViewProps {
  item: MediaTitle;
  libraryStatus: LibraryStatus | null;
  historyEntry?: HistoryEntry;
  onBack: () => void;
  onUpdateLibraryStatus: (status: LibraryStatus | null) => void;
  onSelectGenre: (genre: string) => void;
  onOpenEpisodeDetails: (episodeNumber: number) => void;
  onOpenChapterDetails: (chapterNumber: number) => void;
}

const LIBRARY_STATUS_OPTIONS: { value: LibraryStatus; label: string }[] = [
  { value: 'watching', label: 'قيد المتابعة' },
  { value: 'completed', label: 'مكتمل' },
  { value: 'planned', label: 'أرغب بمتابعته' },
  { value: 'dropped', label: 'متوقف' },
];

export const TitleDetailView = memo(function TitleDetailView({
  item,
  libraryStatus,
  historyEntry,
  onBack,
  onUpdateLibraryStatus,
  onSelectGenre,
  onOpenEpisodeDetails,
  onOpenChapterDetails,
}: TitleDetailViewProps) {
  const [unitSearch, setUnitSearch] = useState('');
  const [lightboxCoverIndex, setLightboxCoverIndex] = useState<number | null>(null);

  const completedUnits = useMemo(
    () => new Set(historyEntry?.completedUnits ?? []),
    [historyEntry]
  );

  const filteredEpisodes = useMemo(() => {
    if (!item.episodes) return [];
    const q = unitSearch.trim().toLowerCase();
    if (!q) return item.episodes;
    return item.episodes.filter(
      (ep) =>
        String(ep.number) === q ||
        ep.titleAr.toLowerCase().includes(q) ||
        ep.titleEn.toLowerCase().includes(q) ||
        ep.titleJp.toLowerCase().includes(q)
    );
  }, [item.episodes, unitSearch]);

  const filteredChapters = useMemo(() => {
    if (!item.chapters) return [];
    const q = unitSearch.trim().toLowerCase();
    if (!q) return item.chapters;
    return item.chapters.filter(
      (ch) =>
        String(ch.number) === q ||
        ch.titleAr.toLowerCase().includes(q) ||
        ch.titleEn.toLowerCase().includes(q) ||
        ch.titleJp.toLowerCase().includes(q)
    );
  }, [item.chapters, unitSearch]);

  // Keyboard controls for Manga Cover Lightbox
  useEffect(() => {
    if (lightboxCoverIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxCoverIndex(null);
      if (e.key === 'ArrowLeft' && lightboxCoverIndex < item.mangaCovers.length - 1) {
        setLightboxCoverIndex(lightboxCoverIndex + 1);
      }
      if (e.key === 'ArrowRight' && lightboxCoverIndex > 0) {
        setLightboxCoverIndex(lightboxCoverIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxCoverIndex, item.mangaCovers.length]);

  const statusText =
    item.status === 'ongoing'
      ? item.type === 'anime'
        ? 'يُعرض حالياً'
        : 'يُنشر حالياً'
      : item.status === 'completed'
      ? 'مكتمل'
      : 'قادم قريباً';

  const resumeUnit = historyEntry?.progressUnit ?? 1;
  const activeLightboxVolume: MangaCoverVolume | null =
    lightboxCoverIndex !== null ? item.mangaCovers[lightboxCoverIndex] ?? null : null;

  return (
    <div className="pb-16">
      {/* Atmospheric Banner (zero heavy filter animation) */}
      <div className="relative h-60 sm:h-76 lg:h-92 w-full overflow-hidden border-b border-white/[0.07]">
        {item.bannerImage ? (
          <img
            src={item.bannerImage}
            alt={item.titleAr}
            referrerPolicy="no-referrer"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-50"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#161926] to-[#07080C]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080C] via-[#07080C]/70 to-[#07080C]/25" />

        <div className="absolute top-4 sm:top-6 inset-x-0 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#07080C]/80 backdrop-blur-md border border-white/[0.1] text-sm font-medium text-white hover:bg-[#0F111A] inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
            <span>العودة</span>
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-28 sm:-mt-36 relative z-10 space-y-12">
        <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-start">
          {/* 2:3 Poster Cover */}
          <div className="w-44 sm:w-52 md:w-64 shrink-0 rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0F111A]">
            <ArtworkCover
              src={item.coverImage}
              alt={item.titleAr}
              theme={item.artworkTheme}
              titleAr={item.titleAr}
              titleRomaji={item.titleJp.romaji}
              priority
            />
          </div>

          {/* Multi-Language Identity, Schedule, Credits & Actions */}
          <div className="flex-1 space-y-5 pt-2 md:pt-14">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#A1A6B8] tabular-nums">
              <span>{item.formatLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{item.year}</span>
              <span aria-hidden="true">·</span>
              <span>{statusText}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#F59E0B] font-semibold">
                <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{item.rating.toFixed(1)}</span>
              </span>
            </div>

            {/* Arabic + English + Japanese (Romaji & Native Kanji/Kana) */}
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight text-balance">
                {item.titleAr}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#A1A6B8]">
                <span className="text-[#D1D5E0] font-medium">{item.titleEn}</span>
                <span aria-hidden="true">·</span>
                <span>{item.titleJp.romaji}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F59E0B]/90">{item.titleJp.native}</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#D1D5E0] leading-relaxed max-w-3xl">
              {item.synopsis}
            </p>

            {/* Broadcast Schedule & Airing Range Highlight Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
              <div className="px-4 py-3 rounded-xl bg-[#0F111A] border border-white/[0.07] flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#E11D48] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6C7287]">مواعيد العرض</p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate tabular-nums">
                    {item.broadcastSchedule}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 rounded-xl bg-[#0F111A] border border-white/[0.07] flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6C7287]">فترة البث / النشر (من — إلى)</p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate tabular-nums">
                    {item.airedRange.from} — {item.airedRange.to ?? 'مستمر حتى الآن'}
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Genre Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {item.genres.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onSelectGenre(g)}
                  className="min-h-[34px] px-3 py-1 rounded-lg bg-[#0F111A] hover:bg-[#161926] border border-white/[0.07] text-xs text-[#D1D5E0] hover:text-white transition-colors cursor-pointer"
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Primary CTA & Library Status Selector */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  item.type === 'anime'
                    ? onOpenEpisodeDetails(resumeUnit)
                    : onOpenChapterDetails(resumeUnit)
                }
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#E11D48] hover:bg-[#FF2E54] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.type === 'anime' ? (
                  <>
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>
                      {historyEntry
                        ? `تفاصيل الحلقة ${historyEntry.progressUnit}`
                        : 'استعراض الحلقة 1'}
                    </span>
                  </>
                ) : (
                  <>
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {historyEntry
                        ? `تفاصيل الفصل ${historyEntry.progressUnit}`
                        : 'استعراض الفصل 1'}
                    </span>
                  </>
                )}
              </button>

              <div className="inline-flex items-center gap-2 rounded-xl bg-[#0F111A] border border-white/[0.1] px-3 min-h-[46px]">
                <Bookmark
                  className={`w-4 h-4 shrink-0 ${
                    libraryStatus ? 'text-[#F59E0B] fill-current' : 'text-[#A1A6B8]'
                  }`}
                  aria-hidden="true"
                />
                <select
                  aria-label="حالة العمل في مكتبتي"
                  value={libraryStatus ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdateLibraryStatus(val ? (val as LibraryStatus) : null);
                  }}
                  className="bg-transparent text-sm font-medium text-white focus:outline-none py-2 cursor-pointer"
                >
                  <option value="" className="bg-[#0F111A] text-[#A1A6B8]">
                    إضافة إلى المكتبة...
                  </option>
                  {LIBRARY_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-[#0F111A] text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Full Production & Creator Credits */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-white/[0.07]">
              <div>
                <dt className="text-xs text-[#6C7287]">الاستوديو / جهة الإنتاج</dt>
                <dd className="text-sm font-medium text-[#F4F4F6] mt-0.5">
                  {item.credits.studio ?? item.serializationOrNetwork}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6C7287]">المؤلفون الأصليون</dt>
                <dd className="text-sm font-medium text-[#F4F4F6] mt-0.5">
                  {item.credits.originalAuthors.join(' · ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6C7287]">كتّاب ورسّامو المانغا</dt>
                <dd className="text-sm font-medium text-[#F4F4F6] mt-0.5">
                  {item.credits.mangaWriters.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Characters & Voice Actors Showcase */}
        {item.characters.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-white/[0.07]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">الشخصيات ومؤدو الأصوات</h2>
                <p className="text-xs sm:text-sm text-[#A1A6B8] mt-0.5">
                  الأدوار الرئيسية والثانوية مع طاقم الأداء الصوتي
                </p>
              </div>
              <span className="text-xs text-[#6C7287] tabular-nums">
                {item.characters.length} شخصيات
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {item.characters.map((char) => (
                <article
                  key={char.id}
                  className="perf-list-row p-4 rounded-xl bg-[#0F111A] border border-white/[0.07] space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 text-[#E11D48]">
                        <User className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-white truncate">
                          {char.nameAr}
                        </h3>
                        <p className="text-xs text-[#6C7287] truncate">{char.nameJp}</p>
                      </div>
                    </div>

                    <span
                      className={`text-[11px] font-semibold shrink-0 ${
                        char.role === 'رئيسي' ? 'text-[#F59E0B]' : 'text-[#A1A6B8]'
                      }`}
                    >
                      {char.role}
                    </span>
                  </div>

                  <p className="text-xs text-[#A1A6B8] leading-relaxed line-clamp-2">
                    {char.briefNote}
                  </p>

                  {char.voiceActor && (
                    <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 text-[#6C7287]">
                        <Mic className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
                        <span>مؤدي الصوت:</span>
                      </span>
                      <span className="font-medium text-[#F4F4F6] truncate">
                        {char.voiceActor.nameAr} ({char.voiceActor.nameJp})
                      </span>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Manga Covers Gallery with Lightbox Preview */}
        {item.mangaCovers.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-white/[0.07]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">أغلفة المانغا والمجلدات</h2>
                <p className="text-xs sm:text-sm text-[#A1A6B8] mt-0.5">
                  اضغط على أي غلاف للمعاينة المكبرة
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A6B8] tabular-nums">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{item.mangaCovers.length} مجلدات</span>
              </span>
            </div>

            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 carousel-track">
              {item.mangaCovers.map((vol, idx) => (
                <button
                  key={vol.volumeNumber}
                  type="button"
                  onClick={() => startTransition(() => setLightboxCoverIndex(idx))}
                  className="w-[44%] sm:w-[28%] md:w-[22%] lg:w-[18%] shrink-0 snap-start text-start rounded-xl bg-[#0F111A] border border-white/[0.07] overflow-hidden gpu-card-lift hover:border-white/[0.16] cursor-pointer"
                >
                  <ArtworkCover
                    src={vol.coverImage}
                    alt={vol.titleAr}
                    theme={vol.theme}
                    titleAr={`المجلد ${vol.volumeNumber}`}
                    titleRomaji={item.titleJp.romaji}
                  />
                  <div className="p-3 space-y-1">
                    <p className="text-xs font-semibold text-white tabular-nums">
                      المجلد {vol.volumeNumber}
                    </p>
                    <p className="text-[11px] text-[#A1A6B8] line-clamp-1">
                      {vol.editionLabel}
                    </p>
                    <p className="text-[11px] text-[#6C7287] tabular-nums">
                      {vol.releaseDate}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Episodes or Chapters List (with content-visibility containment) */}
        <section className="space-y-5 pt-6 border-t border-white/[0.07]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">
                {item.type === 'anime' ? 'قائمة الحلقات' : 'قائمة الفصول'}
              </h2>
              <p className="text-xs sm:text-sm text-[#A1A6B8] mt-0.5">
                {item.type === 'anime'
                  ? 'اضغط على أي حلقة لعرض التفاصيل الكاملة ومنافذ السيرفرات'
                  : 'اضغط على أي فصل لعرض التفاصيل الكاملة ومنفذ الصفحات'}
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                className="w-4 h-4 text-[#6C7287] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={unitSearch}
                onChange={(e) => setUnitSearch(e.target.value)}
                placeholder={
                  item.type === 'anime'
                    ? 'انتقل إلى رقم حلقة أو عنوان...'
                    : 'انتقل إلى رقم فصل أو عنوان...'
                }
                aria-label="تصفية الحلقات أو الفصول"
                className="w-full h-10 ps-10 pe-4 rounded-xl bg-[#0F111A] border border-white/[0.08] focus:border-[#E11D48] focus:outline-none text-sm text-white placeholder:text-[#6C7287]"
              />
            </div>
          </div>

          {item.type === 'anime' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredEpisodes.map((ep) => {
                const isWatched = completedUnits.has(ep.number);
                const isCurrent = historyEntry?.progressUnit === ep.number;
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => onOpenEpisodeDetails(ep.number)}
                    className={`perf-list-row p-4 rounded-xl border text-start flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#E11D48]/10 border-[#E11D48]/40'
                        : 'bg-[#0F111A] hover:bg-[#161926] border-white/[0.07]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold tabular-nums shrink-0 ${
                          isCurrent
                            ? 'bg-[#E11D48] text-white'
                            : 'bg-white/[0.06] text-[#F4F4F6]'
                        }`}
                      >
                        {ep.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {ep.titleAr}
                        </p>
                        <p className="text-xs text-[#A1A6B8] mt-0.5 truncate tabular-nums">
                          {ep.titleJp} · {ep.durationMinutes} د · {ep.releaseDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isWatched && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#F59E0B] font-medium">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>مُشاهدة</span>
                        </span>
                      )}
                      <Play className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="divide-y divide-white/[0.07] rounded-2xl bg-[#0F111A] border border-white/[0.07] overflow-hidden">
              {filteredChapters.map((ch) => {
                const isRead = completedUnits.has(ch.number);
                const isCurrent = historyEntry?.progressUnit === ch.number;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenChapterDetails(ch.number)}
                    className={`perf-list-row w-full p-4 sm:px-5 flex items-center justify-between gap-4 text-start transition-colors cursor-pointer ${
                      isCurrent ? 'bg-[#E11D48]/10' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold tabular-nums shrink-0 ${
                          isCurrent
                            ? 'bg-[#E11D48] text-white'
                            : 'bg-white/[0.06] text-[#F4F4F6]'
                        }`}
                      >
                        {ch.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm sm:text-base font-semibold text-white truncate">
                          الفصل {ch.number}: {ch.titleAr}
                        </p>
                        <p className="text-xs text-[#A1A6B8] mt-0.5 tabular-nums truncate">
                          {ch.titleJp} · {ch.pagesCount} صفحة · {ch.releaseDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {isRead && (
                        <span className="inline-flex items-center gap-1 text-xs text-[#F59E0B] font-medium">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>مقروء</span>
                        </span>
                      )}
                      <BookOpen className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Manga Covers Lightbox Modal */}
      {activeLightboxVolume && lightboxCoverIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxVolume.titleAr}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxCoverIndex(null);
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-[#0F111A] border border-white/[0.12] overflow-hidden gpu-modal-enter">
            <div className="p-4 border-b border-white/[0.07] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {activeLightboxVolume.titleAr}
                </p>
                <p className="text-xs text-[#A1A6B8] tabular-nums">
                  {activeLightboxVolume.editionLabel} · {activeLightboxVolume.releaseDate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCoverIndex(null)}
                aria-label="إغلاق المعاينة"
                className="w-9 h-9 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4">
              <div className="rounded-xl overflow-hidden border border-white/[0.08]">
                <ArtworkCover
                  src={activeLightboxVolume.coverImage}
                  alt={activeLightboxVolume.titleAr}
                  theme={activeLightboxVolume.theme}
                  titleAr={activeLightboxVolume.titleAr}
                  titleRomaji={item.titleJp.romaji}
                  priority
                />
              </div>
            </div>

            <div className="px-4 pb-4 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={lightboxCoverIndex <= 0}
                onClick={() => setLightboxCoverIndex(lightboxCoverIndex - 1)}
                className="min-h-[40px] px-3.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-35 disabled:pointer-events-none text-xs font-medium text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                <span>المجلد السابق</span>
              </button>
              <span className="text-xs text-[#A1A6B8] tabular-nums">
                {lightboxCoverIndex + 1} / {item.mangaCovers.length}
              </span>
              <button
                type="button"
                disabled={lightboxCoverIndex >= item.mangaCovers.length - 1}
                onClick={() => setLightboxCoverIndex(lightboxCoverIndex + 1)}
                className="min-h-[40px] px-3.5 rounded-lg bg-[#E11D48] hover:bg-[#FF2E54] disabled:opacity-35 disabled:pointer-events-none text-xs font-medium text-white inline-flex items-center gap-1 cursor-pointer"
              >
                <span>المجلد التالي</span>
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
