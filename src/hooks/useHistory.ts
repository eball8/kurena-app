import { useCallback, useEffect, useMemo, useState } from 'react';
import { HistoryEntry, MediaType } from '../types/media';

const HISTORY_STORAGE_KEY = 'kurenai_history_v1';

const INITIAL_HISTORY: HistoryEntry[] = [
  {
    mediaId: 'kurenai-blade',
    mediaType: 'anime',
    progressUnit: 4,
    unitTitle: 'رقصة الشفرات الفضية',
    progressPercent: 68,
    completedUnits: [1, 2, 3],
    updatedAt: Date.now() - 3600000,
  },
  {
    mediaId: 'silent-shrine',
    mediaType: 'manga',
    progressUnit: 3,
    unitTitle: 'حبر على ورق الأرز',
    progressPercent: 50,
    completedUnits: [1, 2],
    updatedAt: Date.now() - 7200000,
  },
];

function readHistoryFromStorage(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(INITIAL_HISTORY));
      return INITIAL_HISTORY;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return INITIAL_HISTORY;
  }
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(readHistoryFromStorage);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const recordProgress = useCallback(
    (params: {
      mediaId: string;
      mediaType: MediaType;
      progressUnit: number;
      unitTitle: string;
      progressPercent: number;
      markCompleted?: boolean;
    }) => {
      setHistory((prev) => {
        const existing = prev.find((item) => item.mediaId === params.mediaId);
        const completedSet = new Set(existing?.completedUnits ?? []);
        if (params.markCompleted === true) {
          completedSet.add(params.progressUnit);
        } else if (params.markCompleted === false) {
          completedSet.delete(params.progressUnit);
        }

        const nextEntry: HistoryEntry = {
          mediaId: params.mediaId,
          mediaType: params.mediaType,
          progressUnit: params.progressUnit,
          unitTitle: params.unitTitle,
          progressPercent: Math.max(0, Math.min(100, Math.round(params.progressPercent))),
          completedUnits: Array.from(completedSet).sort((a, b) => a - b),
          updatedAt: Date.now(),
        };

        const rest = prev.filter((item) => item.mediaId !== params.mediaId);
        return [nextEntry, ...rest];
      });
    },
    []
  );

  const getMediaHistory = useCallback(
    (mediaId: string): HistoryEntry | undefined => {
      return history.find((item) => item.mediaId === mediaId);
    },
    [history]
  );

  const removeHistoryItem = useCallback((mediaId: string) => {
    setHistory((prev) => prev.filter((item) => item.mediaId !== mediaId));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const stats = useMemo(() => {
    const episodesWatched = history
      .filter((h) => h.mediaType === 'anime')
      .reduce((sum, h) => sum + Math.max(h.completedUnits.length, h.progressUnit > 0 ? 1 : 0), 0);

    const chaptersRead = history
      .filter((h) => h.mediaType === 'manga')
      .reduce((sum, h) => sum + Math.max(h.completedUnits.length, h.progressUnit > 0 ? 1 : 0), 0);

    return { episodesWatched, chaptersRead };
  }, [history]);

  return {
    history,
    stats,
    recordProgress,
    getMediaHistory,
    removeHistoryItem,
    clearHistory,
  };
}
