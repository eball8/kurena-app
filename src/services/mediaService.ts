import { MEDIA_CATALOG } from '../data/mockData';
import {
  CatalogFilter,
  Episode,
  EpisodeStreamSlotResult,
  MangaChapter,
  MangaChapterPagesSlotResult,
  MediaTitle,
} from '../types/media';

/**
 * Typed Media Integration Interface.
 * Catalog & metadata queries are active; server streaming and chapter page
 * fetchers expose clean typed stubs ready for live backend wiring later.
 */
export interface MediaProvider {
  getSpotlightTitles(): Promise<MediaTitle[]>;
  getCatalog(filter: CatalogFilter): Promise<MediaTitle[]>;
  getTitleById(id: string): Promise<MediaTitle | undefined>;
  getEpisodeDetails(titleId: string, episodeNumber: number): Promise<Episode | null>;
  getChapterDetails(titleId: string, chapterNumber: number): Promise<MangaChapter | null>;

  /**
   * Claude Integration Stub: Wire live anime server resolvers here later.
   */
  fetchEpisodeStreamServers(
    titleId: string,
    episodeNumber: number
  ): Promise<EpisodeStreamSlotResult>;

  /**
   * Claude Integration Stub: Wire live manga chapter page image fetchers here later.
   */
  fetchMangaChapterPages(
    titleId: string,
    chapterNumber: number
  ): Promise<MangaChapterPagesSlotResult>;
}

function normalizeQuery(value: string): string {
  return value.trim().toLowerCase();
}

export class KurenaiMediaService implements MediaProvider {
  async getSpotlightTitles(): Promise<MediaTitle[]> {
    return MEDIA_CATALOG.filter((item) => item.isFeatured);
  }

  async getCatalog(filter: CatalogFilter): Promise<MediaTitle[]> {
    const q = normalizeQuery(filter.query);

    const filtered = MEDIA_CATALOG.filter((item) => {
      if (filter.type !== 'all' && item.type !== filter.type) return false;
      if (filter.status !== 'all' && item.status !== filter.status) return false;
      if (filter.genre && filter.genre !== 'الكل' && !item.genres.includes(filter.genre)) {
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
      if (filter.sort === 'rating') return b.rating - a.rating;
      if (filter.sort === 'newest') return b.year - a.year || b.rating - a.rating;
      return a.popularityRank - b.popularityRank;
    });
  }

  async getTitleById(id: string): Promise<MediaTitle | undefined> {
    return MEDIA_CATALOG.find((item) => item.id === id);
  }

  async getEpisodeDetails(titleId: string, episodeNumber: number): Promise<Episode | null> {
    const title = await this.getTitleById(titleId);
    return title?.episodes?.find((ep) => ep.number === episodeNumber) ?? null;
  }

  async getChapterDetails(titleId: string, chapterNumber: number): Promise<MangaChapter | null> {
    const title = await this.getTitleById(titleId);
    return title?.chapters?.find((ch) => ch.number === chapterNumber) ?? null;
  }

  async fetchEpisodeStreamServers(
    titleId: string,
    episodeNumber: number
  ): Promise<EpisodeStreamSlotResult> {
    return {
      titleId,
      episodeNumber,
      integrationStatus: 'ready_for_backend',
      availableServerSlots: [
        {
          id: 'slot-primary-uhd',
          serverName: 'منفذ السيرفر الرئيسي',
          quality: '1080p',
          language: 'مترجم',
          status: 'stubbed',
        },
        {
          id: 'slot-cloud-hd',
          serverName: 'منفذ السحابة السريع',
          quality: '1080p',
          language: 'مترجم',
          status: 'stubbed',
        },
        {
          id: 'slot-backup-sd',
          serverName: 'منفذ الخادم الاحتياطي',
          quality: '720p',
          language: 'مترجم',
          status: 'stubbed',
        },
      ],
      streamUrl: null,
    };
  }

  async fetchMangaChapterPages(
    titleId: string,
    chapterNumber: number
  ): Promise<MangaChapterPagesSlotResult> {
    const chapter = await this.getChapterDetails(titleId, chapterNumber);
    return {
      titleId,
      chapterNumber,
      integrationStatus: 'ready_for_backend',
      expectedPagesCount: chapter?.pagesCount ?? 28,
      pageUrls: [],
    };
  }
}

export const mediaService: MediaProvider = new KurenaiMediaService();
