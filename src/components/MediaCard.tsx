import { memo } from 'react';
import { BookOpen, Play, Star } from 'lucide-react';
import { MediaTitle } from '../types/media';
import { ArtworkCover } from './ArtworkCover';

interface MediaCardProps {
  item: MediaTitle;
  onSelect: (id: string) => void;
  progressLabel?: string;
  progressPercent?: number;
}

export const MediaCard = memo(function MediaCard({
  item,
  onSelect,
  progressLabel,
  progressPercent,
}: MediaCardProps) {
  const isTopRated = item.rating >= 9.0;

  return (
    <article className="group flex flex-col perf-card">
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        className="text-start w-full flex flex-col rounded-xl bg-[#0F111A] border border-white/[0.07] overflow-hidden gpu-card-lift hover:border-white/[0.16] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
      >
        {/* Fixed 2:3 Aspect Poster Container (Zero CLS) */}
        <div className="relative w-full overflow-hidden">
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
            <ArtworkCover
              src={item.coverImage}
              alt={item.titleAr}
              theme={item.artworkTheme}
              titleAr={item.titleAr}
              titleRomaji={item.titleJp.romaji}
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#07080C]/90 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-200 pointer-events-none" />

          {/* GPU-only Hover Affordance */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <span className="w-11 h-11 rounded-full bg-[#E11D48] text-white flex items-center justify-center">
              {item.type === 'anime' ? (
                <Play className="w-5 h-5 fill-current ms-0.5" aria-hidden="true" />
              ) : (
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              )}
            </span>
          </div>

          {typeof progressPercent === 'number' && (
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15">
              <div
                className="h-full bg-[#E11D48] origin-right"
                style={{ width: `${Math.max(4, Math.min(100, progressPercent))}%` }}
              />
            </div>
          )}
        </div>

        {/* Clean Unboxed Metadata */}
        <div className="p-3.5 flex flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs text-[#A1A6B8] tabular-nums">
            <span>{item.type === 'anime' ? 'أنمي' : 'مانجا'}</span>
            <span aria-hidden="true">·</span>
            <span>{item.year}</span>
            <span aria-hidden="true">·</span>
            <span
              className={`inline-flex items-center gap-1 font-medium ${
                isTopRated ? 'text-[#F59E0B]' : 'text-[#F4F4F6]'
              }`}
            >
              <Star className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>{item.rating.toFixed(1)}</span>
            </span>
          </div>

          <h3 className="text-sm sm:text-[15px] font-semibold text-[#F4F4F6] group-hover:text-white line-clamp-1 leading-snug">
            {item.titleAr}
          </h3>

          <p className="text-xs text-[#6C7287] line-clamp-1">
            {progressLabel ?? `${item.titleJp.romaji} · ${item.titleJp.native}`}
          </p>
        </div>
      </button>
    </article>
  );
});
