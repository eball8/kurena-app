import { memo, startTransition, useMemo, useState } from 'react';
import { BookOpen, Play, Trash2 } from 'lucide-react';
import { HistoryEntry, LibraryEntry, LibraryStatus, MediaTitle } from '../types/media';
import { MediaCard } from './MediaCard';

interface LibraryViewProps {
  catalog: MediaTitle[];
  entries: LibraryEntry[];
  history: HistoryEntry[];
  libraryStats: { total: number; completed: number; watching: number };
  historyStats: { episodesWatched: number; chaptersRead: number };
  onSelectTitle: (id: string) => void;
  onUpdateStatus: (mediaId: string, status: LibraryStatus) => void;
  onRemoveEntry: (mediaId: string) => void;
  onClearHistory: () => void;
  onExplore: () => void;
}

type LibraryTab = 'anime' | 'manga' | 'history';

const STATUS_LABELS: Record<LibraryStatus, string> = {
  watching: 'قيد المتابعة',
  completed: 'مكتمل',
  planned: 'أرغب بمتابعته',
  dropped: 'متوقف',
};

export const LibraryView = memo(function LibraryView({
  catalog,
  entries,
  history,
  libraryStats,
  historyStats,
  onSelectTitle,
  onUpdateStatus,
  onRemoveEntry,
  onClearHistory,
  onExplore,
}: LibraryViewProps) {
  const [activeTab, setActiveTab] = useState<LibraryTab>('anime');
  const [statusFilter, setStatusFilter] = useState<'all' | LibraryStatus>('all');

  const savedAnime = useMemo(() => {
    return entries
      .map((entry) => ({
        entry,
        media: catalog.find((c) => c.id === entry.mediaId),
      }))
      .filter(
        (pair): pair is { entry: LibraryEntry; media: MediaTitle } =>
          Boolean(pair.media) &&
          pair.media!.type === 'anime' &&
          (statusFilter === 'all' || pair.entry.status === statusFilter)
      );
  }, [catalog, entries, statusFilter]);

  const savedManga = useMemo(() => {
    return entries
      .map((entry) => ({
        entry,
        media: catalog.find((c) => c.id === entry.mediaId),
      }))
      .filter(
        (pair): pair is { entry: LibraryEntry; media: MediaTitle } =>
          Boolean(pair.media) &&
          pair.media!.type === 'manga' &&
          (statusFilter === 'all' || pair.entry.status === statusFilter)
      );
  }, [catalog, entries, statusFilter]);

  const historyPairs = useMemo(() => {
    return history
      .map((h) => ({
        entry: h,
        media: catalog.find((c) => c.id === h.mediaId),
      }))
      .filter((pair): pair is { entry: HistoryEntry; media: MediaTitle } => Boolean(pair.media));
  }, [catalog, history]);

  const activeItems = activeTab === 'anime' ? savedAnime : savedManga;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">مكتبتي الشخصية</h1>
        <p className="text-sm text-[#A1A6B8]">
          تنظيم قائمة المتابعة، الأعمال المكتملة، وسجل المشاهدة والقراءة المحفوظ محلياً
        </p>
      </div>

      {/* Quick Stats Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-4 sm:p-5 rounded-xl bg-[#0F111A] border border-white/[0.07]">
          <p className="text-xs text-[#A1A6B8]">إجمالي الأعمال المحفوظة</p>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-1.5 tabular-nums">
            {libraryStats.total}
          </p>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-[#0F111A] border border-white/[0.07]">
          <p className="text-xs text-[#A1A6B8]">الأعمال المكتملة</p>
          <p className="text-2xl sm:text-3xl font-bold text-[#F59E0B] mt-1.5 tabular-nums">
            {libraryStats.completed}
          </p>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-[#0F111A] border border-white/[0.07]">
          <p className="text-xs text-[#A1A6B8]">الحلقات المشاهدة</p>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-1.5 tabular-nums">
            {historyStats.episodesWatched}
          </p>
        </div>
        <div className="p-4 sm:p-5 rounded-xl bg-[#0F111A] border border-white/[0.07]">
          <p className="text-xs text-[#A1A6B8]">الفصول المقروءة</p>
          <p className="text-2xl sm:text-3xl font-bold text-white mt-1.5 tabular-nums">
            {historyStats.chaptersRead}
          </p>
        </div>
      </div>

      {/* Tabs & Status Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.07] pb-4">
        <div className="inline-flex p-1 rounded-xl bg-[#0F111A] border border-white/[0.07] self-start">
          {(
            [
              { id: 'anime', label: 'الأنمي المحفوظ' },
              { id: 'manga', label: 'المانجا المحفوظة' },
              { id: 'history', label: 'سجل المتابعة' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => startTransition(() => setActiveTab(tab.id))}
              className={`min-h-[40px] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#E11D48] text-white'
                  : 'text-[#A1A6B8] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== 'history' ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'watching', 'completed', 'planned', 'dropped'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => startTransition(() => setStatusFilter(st))}
                className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-white/15 border-white/25 text-white'
                    : 'bg-[#0F111A] border-white/[0.07] text-[#A1A6B8] hover:text-white'
                }`}
              >
                {st === 'all' ? 'الكل' : STATUS_LABELS[st]}
              </button>
            ))}
          </div>
        ) : (
          historyPairs.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#0F111A] hover:bg-white/[0.08] border border-white/[0.07] text-xs font-medium text-[#A1A6B8] hover:text-white inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>مسح السجل</span>
            </button>
          )
        )}
      </div>

      {/* Content */}
      {activeTab !== 'history' ? (
        activeItems.length === 0 ? (
          <div className="py-16 px-4 text-center rounded-2xl bg-[#0F111A] border border-white/[0.07] space-y-4">
            <p className="text-lg font-semibold text-white">لا توجد أعمال في هذا القسم حالياً</p>
            <p className="text-sm text-[#A1A6B8]">
              أضف أعمالك المفضلة من الدليل لتنظيم قائمة المشاهدة والقراءة الخاصة بك.
            </p>
            <button
              type="button"
              onClick={onExplore}
              className="min-h-[44px] px-6 py-2 rounded-xl bg-[#E11D48] hover:bg-[#FF2E54] text-white text-sm font-medium cursor-pointer"
            >
              استكشاف الدليل
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
            {activeItems.map(({ entry, media }) => (
              <div key={media.id} className="space-y-2">
                <MediaCard item={media} onSelect={onSelectTitle} />
                <div className="flex items-center justify-between gap-2 px-1">
                  <select
                    aria-label={`تغيير حالة ${media.titleAr}`}
                    value={entry.status}
                    onChange={(e) => onUpdateStatus(media.id, e.target.value as LibraryStatus)}
                    className="flex-1 min-h-[36px] px-2.5 rounded-lg bg-[#0F111A] border border-white/[0.07] text-xs text-[#F4F4F6] focus:outline-none focus:border-[#E11D48]"
                  >
                    {Object.entries(STATUS_LABELS).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => onRemoveEntry(media.id)}
                    aria-label={`إزالة ${media.titleAr} من المكتبة`}
                    className="w-9 h-9 rounded-lg bg-[#0F111A] hover:bg-[#E11D48]/20 border border-white/[0.07] flex items-center justify-center text-[#A1A6B8] hover:text-[#FF2E54] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : historyPairs.length === 0 ? (
        <div className="py-16 px-4 text-center rounded-2xl bg-[#0F111A] border border-white/[0.07] space-y-4">
          <p className="text-lg font-semibold text-white">سجل المتابعة فارغ</p>
          <p className="text-sm text-[#A1A6B8]">
            عند استعراض الحلقات أو الفصول وتحديد تقدمك، سيُحفظ هنا تلقائياً.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-white/[0.07] rounded-2xl bg-[#0F111A] border border-white/[0.07] overflow-hidden">
          {historyPairs.map(({ entry, media }) => (
            <button
              key={media.id}
              type="button"
              onClick={() => onSelectTitle(media.id)}
              className="perf-list-row w-full p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors text-start cursor-pointer"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center shrink-0 text-[#E11D48]">
                  {media.type === 'anime' ? (
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  ) : (
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-semibold text-white truncate">
                    {media.titleAr}
                  </p>
                  <p className="text-xs text-[#A1A6B8] mt-0.5 truncate tabular-nums">
                    {media.type === 'anime' ? 'الحلقة' : 'الفصل'} {entry.progressUnit} —{' '}
                    {entry.unitTitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="hidden sm:block w-28 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#E11D48]"
                    style={{ width: `${entry.progressPercent}%` }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#F59E0B] tabular-nums">
                  {entry.progressPercent}%
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
});
