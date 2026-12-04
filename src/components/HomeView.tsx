import { memo, useCallback, useMemo } from 'react';
import { HistoryEntry, MediaTitle } from '../types/media';
import { HeroSpotlight } from './HeroSpotlight';
import { ShelfRow } from './ShelfRow';

interface HomeViewProps {
  catalog: MediaTitle[];
  spotlightTitles: MediaTitle[];
  history: HistoryEntry[];
  isInLibrary: (id: string) => boolean;
  onToggleLibrary: (id: string) => void;
  onSelectTitle: (id: string) => void;
  onWatchOrRead: (item: MediaTitle) => void;
  onOpenExplore: (preset?: { type?: 'all' | 'anime' | 'manga'; sort?: 'popularity' | 'rating' | 'newest' }) => void;
}

export const HomeView = memo(function HomeView({
  catalog,
  spotlightTitles,
  history,
  isInLibrary,
  onToggleLibrary,
  onSelectTitle,
  onWatchOrRead,
  onOpenExplore,
}: HomeViewProps) {
  const continueItems = useMemo(() => {
    const items: MediaTitle[] = [];
    const progressMap: Record<string, { label: string; percent: number }> = {};

    for (const h of history) {
      const found = catalog.find((c) => c.id === h.mediaId);
      if (found) {
        items.push(found);
        const prefix = found.type === 'anime' ? 'الحلقة' : 'الفصل';
        progressMap[found.id] = {
          label: `${prefix} ${h.progressUnit} · ${h.progressPercent}%`,
          percent: h.progressPercent,
        };
      }
    }
    return { items, progressMap };
  }, [catalog, history]);

  const trendingItems = useMemo(
    () =>
      catalog
        .filter((item) => item.isTrending)
        .sort((a, b) => a.popularityRank - b.popularityRank),
    [catalog]
  );

  const ongoingItems = useMemo(
    () => catalog.filter((item) => item.status === 'ongoing'),
    [catalog]
  );

  const topRatedItems = useMemo(
    () => [...catalog].sort((a, b) => b.rating - a.rating),
    [catalog]
  );

  const viewTrending = useCallback(() => onOpenExplore({ sort: 'popularity' }), [onOpenExplore]);
  const viewNewest = useCallback(() => onOpenExplore({ sort: 'newest' }), [onOpenExplore]);
  const viewTopRated = useCallback(() => onOpenExplore({ sort: 'rating' }), [onOpenExplore]);

  return (
    <div className="pb-16">
      <HeroSpotlight
        titles={spotlightTitles}
        isInLibrary={isInLibrary}
        onToggleLibrary={onToggleLibrary}
        onWatchOrRead={onWatchOrRead}
        onOpenDetail={onSelectTitle}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {continueItems.items.length > 0 && (
          <ShelfRow
            title="متابعة المشاهدة والقراءة"
            subtitle="استأنف من حيث توقفت آخر مرة"
            items={continueItems.items}
            progressMap={continueItems.progressMap}
            onSelect={onSelectTitle}
          />
        )}

        <ShelfRow
          title="الأكثر رواجاً الآن"
          subtitle="الأعمال الأعلى تفاعلاً هذا الأسبوع"
          items={trendingItems}
          onSelect={onSelectTitle}
          onViewAll={viewTrending}
        />

        <ShelfRow
          title="يُعرض ويُنشر حالياً"
          subtitle="تحديثات مستمرة للحلقات والفصول الجديدة"
          items={ongoingItems}
          onSelect={onSelectTitle}
          onViewAll={viewNewest}
        />

        <ShelfRow
          title="الأعلى تقييماً"
          subtitle="مختارات النخبة بتقييمات تتجاوز 8.8"
          items={topRatedItems}
          onSelect={onSelectTitle}
          onViewAll={viewTopRated}
        />
      </div>
    </div>
  );
});
