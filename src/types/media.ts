export type MediaType = 'anime' | 'manga';

export type MediaStatus = 'ongoing' | 'completed' | 'upcoming';

export type LibraryStatus = 'watching' | 'completed' | 'planned' | 'dropped';

export type SortOption = 'popularity' | 'rating' | 'newest';

export type AppView = 'home' | 'explore' | 'anime' | 'manga' | 'library' | 'detail';

export type ArtworkTheme =
  | 'crimson_blade'
  | 'abyss_citadel'
  | 'noir_rain'
  | 'silent_shrine'
  | 'astral_waltz'
  | 'iron_lotus'
  | 'silver_blade'
  | 'eclipse_archive'
  | 'porcelain_mask'
  | 'sakura_clockwork';

export interface JapaneseTitle {
  romaji: string;
  native: string;
}

export interface AiringRange {
  from: string;
  to: string | null; // null indicates ongoing ("مستمر حتى الآن")
}

export interface ProductionCredits {
  studio?: string;
  originalAuthors: string[];
  mangaWriters: string[];
}

export interface VoiceActorCredit {
  nameAr: string;
  nameJp: string;
  language: string;
}

export interface CharacterCredit {
  id: string;
  nameAr: string;
  nameJp: string;
  role: 'رئيسي' | 'ثانوي';
  briefNote: string;
  voiceActor?: VoiceActorCredit;
}

export interface MangaCoverVolume {
  volumeNumber: number;
  titleAr: string;
  releaseDate: string;
  editionLabel: string;
  coverImage?: string;
  theme: ArtworkTheme;
}

export interface StreamServerSlot {
  id: string;
  serverName: string;
  quality: '1080p' | '720p' | '480p';
  language: 'مترجم' | 'مدبلج';
  status: 'stubbed';
}

export interface EpisodeStreamSlotResult {
  titleId: string;
  episodeNumber: number;
  integrationStatus: 'ready_for_backend';
  availableServerSlots: StreamServerSlot[];
  streamUrl: string | null;
}

export interface MangaChapterPagesSlotResult {
  titleId: string;
  chapterNumber: number;
  integrationStatus: 'ready_for_backend';
  expectedPagesCount: number;
  pageUrls: string[];
}

export interface Episode {
  id: string;
  number: number;
  titleAr: string;
  titleEn: string;
  titleJp: string;
  durationMinutes: number;
  releaseDate: string;
  synopsis: string;
  featuredCharacterIds: string[];
}

export interface MangaChapter {
  id: string;
  number: number;
  titleAr: string;
  titleEn: string;
  titleJp: string;
  releaseDate: string;
  pagesCount: number;
  synopsis: string;
}

export interface MediaTitle {
  id: string;
  type: MediaType;
  formatLabel: string;
  titleAr: string;
  titleEn: string;
  titleRomaji: string;
  titleJp: JapaneseTitle;
  synopsis: string;
  year: number;
  status: MediaStatus;
  rating: number;
  popularityRank: number;
  genres: string[];
  creatorOrStudio: string;
  serializationOrNetwork: string;
  broadcastSchedule: string;
  airedRange: AiringRange;
  credits: ProductionCredits;
  characters: CharacterCredit[];
  mangaCovers: MangaCoverVolume[];
  coverImage?: string;
  bannerImage?: string;
  artworkTheme: ArtworkTheme;
  isFeatured?: boolean;
  isTrending?: boolean;
  totalCount: number;
  episodes?: Episode[];
  chapters?: MangaChapter[];
}

export interface LibraryEntry {
  mediaId: string;
  status: LibraryStatus;
  updatedAt: number;
}

export interface HistoryEntry {
  mediaId: string;
  mediaType: MediaType;
  progressUnit: number;
  unitTitle: string;
  progressPercent: number;
  completedUnits: number[];
  updatedAt: number;
}

export interface CatalogFilter {
  query: string;
  type: 'all' | MediaType;
  status: 'all' | MediaStatus;
  genre: string;
  sort: SortOption;
}
