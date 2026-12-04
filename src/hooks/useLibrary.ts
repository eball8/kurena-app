import { useCallback, useEffect, useMemo, useState } from 'react';
import { LibraryEntry, LibraryStatus } from '../types/media';

const LIBRARY_STORAGE_KEY = 'kurenai_library_v1';

const INITIAL_LIBRARY: LibraryEntry[] = [
  { mediaId: 'kurenai-blade', status: 'watching', updatedAt: Date.now() - 86400000 },
  { mediaId: 'silent-shrine', status: 'watching', updatedAt: Date.now() - 172800000 },
  { mediaId: 'noir-rain', status: 'completed', updatedAt: Date.now() - 432000000 },
];

function readLibraryFromStorage(): LibraryEntry[] {
  try {
    const raw = window.localStorage.getItem(LIBRARY_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(INITIAL_LIBRARY));
      return INITIAL_LIBRARY;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return INITIAL_LIBRARY;
  }
}

export function useLibrary() {
  const [entries, setEntries] = useState<LibraryEntry[]>(readLibraryFromStorage);

  useEffect(() => {
    try {
      window.localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [entries]);

  const getEntryStatus = useCallback(
    (mediaId: string): LibraryStatus | null => {
      return entries.find((item) => item.mediaId === mediaId)?.status ?? null;
    },
    [entries]
  );

  const isInLibrary = useCallback(
    (mediaId: string): boolean => {
      return entries.some((item) => item.mediaId === mediaId);
    },
    [entries]
  );

  const setLibraryStatus = useCallback((mediaId: string, status: LibraryStatus) => {
    setEntries((prev) => {
      const exists = prev.some((item) => item.mediaId === mediaId);
      if (exists) {
        return prev.map((item) =>
          item.mediaId === mediaId ? { ...item, status, updatedAt: Date.now() } : item
        );
      }
      return [{ mediaId, status, updatedAt: Date.now() }, ...prev];
    });
  }, []);

  const removeFromLibrary = useCallback((mediaId: string) => {
    setEntries((prev) => prev.filter((item) => item.mediaId !== mediaId));
  }, []);

  const toggleQuickSave = useCallback((mediaId: string) => {
    setEntries((prev) => {
      const exists = prev.some((item) => item.mediaId === mediaId);
      if (exists) {
        return prev.filter((item) => item.mediaId !== mediaId);
      }
      return [{ mediaId, status: 'watching', updatedAt: Date.now() }, ...prev];
    });
  }, []);

  const stats = useMemo(() => {
    const completed = entries.filter((e) => e.status === 'completed').length;
    const watching = entries.filter((e) => e.status === 'watching').length;
    return {
      total: entries.length,
      completed,
      watching,
    };
  }, [entries]);

  return {
    entries,
    stats,
    getEntryStatus,
    isInLibrary,
    setLibraryStatus,
    removeFromLibrary,
    toggleQuickSave,
  };
}
