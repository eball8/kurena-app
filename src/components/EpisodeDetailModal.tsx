import { memo, useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Server,
  Users,
  X,
} from 'lucide-react';
import { mediaService } from '../services/mediaService';
import { Episode, EpisodeStreamSlotResult, MediaTitle } from '../types/media';

interface EpisodeDetailModalProps {
  media: MediaTitle;
  episodeNumber: number;
  isWatched: boolean;
  onToggleWatched: (episode: Episode, watched: boolean) => void;
  onChangeEpisode: (episodeNumber: number) => void;
  onClose: () => void;
}

export const EpisodeDetailModal = memo(function EpisodeDetailModal({
  media,
  episodeNumber,
  isWatched,
  onToggleWatched,
  onChangeEpisode,
  onClose,
}: EpisodeDetailModalProps) {
  const episodes = media.episodes ?? [];
  const episode = useMemo(
    () => episodes.find((e) => e.number === episodeNumber) ?? episodes[0],
    [episodes, episodeNumber]
  );

  const [slotInfo, setSlotInfo] = useState<EpisodeStreamSlotResult | null>(null);

  useEffect(() => {
    let active = true;
    if (!episode) return;
    mediaService.fetchEpisodeStreamServers(media.id, episode.number).then((res) => {
      if (active) setSlotInfo(res);
    });
    return () => {
      active = false;
    };
  }, [media.id, episode]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const featuredCharacters = useMemo(() => {
    if (!episode) return [];
    const idSet = new Set(episode.featuredCharacterIds);
    return media.characters.filter((c) => idSet.has(c.id));
  }, [episode, media.characters]);

  if (!episode) return null;

  const hasPrev = episode.number > 1;
  const hasNext = episode.number < episodes.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`تفاصيل الحلقة ${episode.number} — ${media.titleAr}`}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl rounded-2xl bg-[#0F111A] border border-white/[0.1] overflow-hidden gpu-modal-enter my-auto">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/[0.07] flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#F59E0B] font-medium tabular-nums">
              <span>{media.titleAr}</span>
              <span aria-hidden="true">·</span>
              <span>الحلقة {episode.number}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {episode.titleAr}
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A6B8]">
              {episode.titleEn} · {episode.titleJp}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل الحلقة"
            className="w-10 h-10 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] flex items-center justify-center text-white shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Quick Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#D1D5E0] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
              <span>تاريخ البث: {episode.releaseDate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
              <span>المدة: {episode.durationMinutes} دقيقة</span>
            </span>
          </div>

          {/* Full Episode Synopsis */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-[#A1A6B8]">ملخص الحلقة</h3>
            <p className="text-sm sm:text-base text-[#E2E4EC] leading-relaxed">
              {episode.synopsis}
            </p>
          </div>

          {/* Featured Characters in this Episode */}
          {featuredCharacters.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#A1A6B8] inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>الشخصيات الظاهرة في الحلقة</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featuredCharacters.map((char) => (
                  <div
                    key={char.id}
                    className="p-3 rounded-xl bg-[#07080C] border border-white/[0.07] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{char.nameAr}</p>
                      <p className="text-xs text-[#6C7287] truncate">{char.nameJp}</p>
                    </div>
                    {char.voiceActor && (
                      <div className="text-end shrink-0">
                        <p className="text-xs font-medium text-[#F59E0B]">{char.voiceActor.nameAr}</p>
                        <p className="text-[11px] text-[#6C7287]">{char.voiceActor.nameJp}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Claude Integration Slot Placeholder (No Live Scrapers/Video Fetchers Yet) */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#07080C] border border-dashed border-[#E11D48]/35 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <Server className="w-4 h-4 text-[#E11D48]" aria-hidden="true" />
                <span>جاهز للربط بالسيرفرات (Claude Integration Slot)</span>
              </div>
              <span className="text-[11px] text-[#F59E0B] tabular-nums">
                mediaService.fetchEpisodeStreamServers
              </span>
            </div>

            <p className="text-xs text-[#A1A6B8] leading-relaxed">
              منطقة مخصصة لربط سيرفرات البث الحقيقية للحلقة {episode.number} لاحقاً دون الحاجة لتعديل واجهة التفاصيل.
            </p>

            {slotInfo && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                {slotInfo.availableServerSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="px-3 py-2 rounded-lg bg-[#0F111A] border border-white/[0.07] flex items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[#D1D5E0] truncate">{slot.serverName}</span>
                    <span className="text-[#6C7287] tabular-nums shrink-0">{slot.quality}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:px-6 border-t border-white/[0.07] bg-[#07080C]/60 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleWatched(episode, !isWatched)}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              isWatched
                ? 'bg-[#F59E0B]/15 border-[#F59E0B]/40 text-[#F59E0B]'
                : 'bg-[#0F111A] hover:bg-[#161926] border-white/[0.1] text-white'
            }`}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>{isWatched ? 'تمت المشاهدة' : 'تحديد كحلقة مُشاهدة'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => onChangeEpisode(episode.number - 1)}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0F111A] hover:bg-[#161926] border border-white/[0.08] disabled:opacity-35 disabled:pointer-events-none text-xs sm:text-sm font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <span>السابقة</span>
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => onChangeEpisode(episode.number + 1)}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#E11D48] hover:bg-[#FF2E54] disabled:opacity-35 disabled:pointer-events-none text-xs sm:text-sm font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>التالية</span>
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
