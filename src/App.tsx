/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { startTransition, useCallback, useMemo, useState } from 'react';
import { ChapterDetailModal } from './components/ChapterDetailModal';
import { EpisodeDetailModal } from './components/EpisodeDetailModal';
import { ExploreView } from './components/ExploreView';
import { HomeView } from './components/HomeView';
import { LibraryView } from './components/LibraryView';
import { Navbar } from './components/Navbar';
import { TitleDetailView } from './components/TitleDetailView';
import { MEDIA_CATALOG } from './data/mockData';
import { useHistory } from './hooks/useHistory';
import { useLibrary } from './hooks/useLibrary';
import { AppView, Episode, MangaChapter, MediaTitle, SortOption } from './types/media';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedTitleId, setSelectedTitleId] = useState<string | null>(null);
  const [previousView, setPreviousView] = useState<AppView>('home');

  const [exploreSort, setExploreSort] = useState<SortOption>('popularity');
  const [exploreGenre, setExploreGenre] = useState<string>('الكل');
  const [autoFocusSearch, setAutoFocusSearch] = useState(false);

  // Sleek Descriptive Modals with Claude Integration Slots
  const [activeEpisodeModal, setActiveEpisodeModal] = useState<{
    mediaId: string;
    episodeNumber: number;
  } | null>(null);
  const [activeChapterModal, setActiveChapterModal] = useState<{
    mediaId: string;
    chapterNumber: number;
  } | null>(null);

  const {
    entries: libraryEntries,
    stats: libraryStats,
    getEntryStatus,
    isInLibrary,
    setLibraryStatus,
    removeFromLibrary,
    toggleQuickSave,
  } = useLibrary();

  const {
    history,
    stats: historyStats,
    recordProgress,
    getMediaHistory,
    clearHistory,
  } = useHistory();

  const spotlightTitles = useMemo(
    () => MEDIA_CATALOG.filter((item) => item.isFeatured),
    []
  );

  const selectedMedia = useMemo(
    () => MEDIA_CATALOG.find((item) => item.id === selectedTitleId) ?? null,
    [selectedTitleId]
  );

  const episodeModalMedia = useMemo(
    () =>
      activeEpisodeModal
        ? MEDIA_CATALOG.find((item) => item.id === activeEpisodeModal.mediaId) ?? null
        : null,
    [activeEpisodeModal]
  );

  const chapterModalMedia = useMemo(
    () =>
      activeChapterModal
        ? MEDIA_CATALOG.find((item) => item.id === activeChapterModal.mediaId) ?? null
        : null,
    [activeChapterModal]
  );

  const handleNavigate = useCallback((view: AppView) => {
    startTransition(() => {
      setAutoFocusSearch(false);
      if (view === 'explore') {
        setExploreGenre('الكل');
        setExploreSort('popularity');
      }
      setCurrentView(view);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSearch = useCallback(() => {
    startTransition(() => {
      setExploreGenre('الكل');
      setExploreSort('popularity');
      setAutoFocusSearch(true);
      setCurrentView('explore');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTitle = useCallback(
    (id: string) => {
      startTransition(() => {
        if (currentView !== 'detail') {
          setPreviousView(currentView);
        }
        setSelectedTitleId(id);
        setCurrentView('detail');
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentView]
  );

  const handleHeroPrimaryAction = useCallback(
    (item: MediaTitle) => {
      const existing = getMediaHistory(item.id);
      const unit = existing?.progressUnit ?? 1;
      startTransition(() => {
        if (item.type === 'anime') {
          setActiveEpisodeModal({ mediaId: item.id, episodeNumber: unit });
        } else {
          setActiveChapterModal({ mediaId: item.id, chapterNumber: unit });
        }
      });
    },
    [getMediaHistory]
  );

  const handleOpenExplorePreset = useCallback(
    (preset?: {
      type?: 'all' | 'anime' | 'manga';
      sort?: SortOption;
      genre?: string;
    }) => {
      startTransition(() => {
        setExploreSort(preset?.sort ?? 'popularity');
        setExploreGenre(preset?.genre ?? 'الكل');
        setAutoFocusSearch(false);
        if (preset?.type === 'anime') {
          setCurrentView('anime');
        } else if (preset?.type === 'manga') {
          setCurrentView('manga');
        } else {
          setCurrentView('explore');
        }
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleToggleEpisodeWatched = useCallback(
    (media: MediaTitle, episode: Episode, watched: boolean) => {
      const total = media.episodes?.length ?? media.totalCount;
      const percent = Math.min(100, Math.round((episode.number / Math.max(1, total)) * 100));
      recordProgress({
        mediaId: media.id,
        mediaType: 'anime',
        progressUnit: episode.number,
        unitTitle: episode.titleAr,
        progressPercent: watched ? Math.max(percent, 10) : Math.max(0, percent - 10),
        markCompleted: watched,
      });
    },
    [recordProgress]
  );

  const handleToggleChapterRead = useCallback(
    (media: MediaTitle, chapter: MangaChapter, read: boolean) => {
      const total = media.chapters?.length ?? media.totalCount;
      const percent = Math.min(100, Math.round((chapter.number / Math.max(1, total)) * 100));
      recordProgress({
        mediaId: media.id,
        mediaType: 'manga',
        progressUnit: chapter.number,
        unitTitle: chapter.titleAr,
        progressPercent: read ? Math.max(percent, 10) : Math.max(0, percent - 10),
        markCompleted: read,
      });
    },
    [recordProgress]
  );

  return (
    <div className="min-h-dvh bg-[#07080C] text-[#F4F4F6] flex flex-col pb-16 md:pb-0">
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenSearch={handleOpenSearch}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            catalog={MEDIA_CATALOG}
            spotlightTitles={spotlightTitles}
            history={history}
            isInLibrary={isInLibrary}
            onToggleLibrary={toggleQuickSave}
            onSelectTitle={handleSelectTitle}
            onWatchOrRead={handleHeroPrimaryAction}
            onOpenExplore={handleOpenExplorePreset}
          />
        )}

        {(currentView === 'explore' ||
          currentView === 'anime' ||
          currentView === 'manga') && (
          <ExploreView
            initialType={
              currentView === 'anime'
                ? 'anime'
                : currentView === 'manga'
                ? 'manga'
                : 'all'
            }
            initialSort={exploreSort}
            initialGenre={exploreGenre}
            autoFocusSearch={autoFocusSearch}
            onSelectTitle={handleSelectTitle}
          />
        )}

        {currentView === 'library' && (
          <LibraryView
            catalog={MEDIA_CATALOG}
            entries={libraryEntries}
            history={history}
            libraryStats={libraryStats}
            historyStats={historyStats}
            onSelectTitle={handleSelectTitle}
            onUpdateStatus={setLibraryStatus}
            onRemoveEntry={removeFromLibrary}
            onClearHistory={clearHistory}
            onExplore={() => handleNavigate('explore')}
          />
        )}

        {currentView === 'detail' && selectedMedia && (
          <TitleDetailView
            item={selectedMedia}
            libraryStatus={getEntryStatus(selectedMedia.id)}
            historyEntry={getMediaHistory(selectedMedia.id)}
            onBack={() => handleNavigate(previousView)}
            onUpdateLibraryStatus={(status) => {
              if (status) {
                setLibraryStatus(selectedMedia.id, status);
              } else {
                removeFromLibrary(selectedMedia.id);
              }
            }}
            onSelectGenre={(genre) =>
              handleOpenExplorePreset({ type: 'all', genre })
            }
            onOpenEpisodeDetails={(epNum) =>
              startTransition(() =>
                setActiveEpisodeModal({ mediaId: selectedMedia.id, episodeNumber: epNum })
              )
            }
            onOpenChapterDetails={(chNum) =>
              startTransition(() =>
                setActiveChapterModal({ mediaId: selectedMedia.id, chapterNumber: chNum })
              )
            }
          />
        )}
      </main>

      <footer className="border-t border-white/[0.07] py-8 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6C7287]">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#F4F4F6]">كوريناي</span>
            <span aria-hidden="true">·</span>
            <span>منصة الأنمي والمانجا المترجمة</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('anime')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              دليل الأنمي
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('manga')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              دليل المانجا
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('library')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              مكتبتي
            </button>
          </div>
        </div>
      </footer>

      {/* Episode Details & Server Integration Slot Modal */}
      {episodeModalMedia && activeEpisodeModal && (
        <EpisodeDetailModal
          media={episodeModalMedia}
          episodeNumber={activeEpisodeModal.episodeNumber}
          isWatched={
            getMediaHistory(episodeModalMedia.id)?.completedUnits.includes(
              activeEpisodeModal.episodeNumber
            ) ?? false
          }
          onToggleWatched={(ep, watched) =>
            handleToggleEpisodeWatched(episodeModalMedia, ep, watched)
          }
          onChangeEpisode={(epNum) =>
            startTransition(() =>
              setActiveEpisodeModal({ mediaId: episodeModalMedia.id, episodeNumber: epNum })
            )
          }
          onClose={() => setActiveEpisodeModal(null)}
        />
      )}

      {/* Chapter Details & Pages Integration Slot Modal */}
      {chapterModalMedia && activeChapterModal && (
        <ChapterDetailModal
          media={chapterModalMedia}
          chapterNumber={activeChapterModal.chapterNumber}
          isRead={
            getMediaHistory(chapterModalMedia.id)?.completedUnits.includes(
              activeChapterModal.chapterNumber
            ) ?? false
          }
          onToggleRead={(ch, read) =>
            handleToggleChapterRead(chapterModalMedia, ch, read)
          }
          onChangeChapter={(chNum) =>
            startTransition(() =>
              setActiveChapterModal({ mediaId: chapterModalMedia.id, chapterNumber: chNum })
            )
          }
          onClose={() => setActiveChapterModal(null)}
        />
      )}
    </div>
  );
}
