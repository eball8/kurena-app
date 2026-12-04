import { memo, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  X,
} from 'lucide-react';
import { mediaService } from '../services/mediaService';
import { MangaChapter, MangaChapterPagesSlotResult, MediaTitle } from '../types/media';

interface ChapterDetailModalProps {
  media: MediaTitle;
  chapterNumber: number;
  isRead: boolean;
  onToggleRead: (chapter: MangaChapter, read: boolean) => void;
  onChangeChapter: (chapterNumber: number) => void;
  onClose: () => void;
}

export const ChapterDetailModal = memo(function ChapterDetailModal({
  media,
  chapterNumber,
  isRead,
  onToggleRead,
  onChangeChapter,
  onClose,
}: ChapterDetailModalProps) {
  const chapters = media.chapters ?? [];
  const chapter = useMemo(
    () => chapters.find((c) => c.number === chapterNumber) ?? chapters[0],
    [chapters, chapterNumber]
  );

  const [slotInfo, setSlotInfo] = useState<MangaChapterPagesSlotResult | null>(null);

  useEffect(() => {
    let active = true;
    if (!chapter) return;
    mediaService.fetchMangaChapterPages(media.id, chapter.number).then((res) => {
      if (active) setSlotInfo(res);
    });
    return () => {
      active = false;
    };
  }, [media.id, chapter]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!chapter) return null;

  const hasPrev = chapter.number > 1;
  const hasNext = chapter.number < chapters.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`تفاصيل الفصل ${chapter.number} — ${media.titleAr}`}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-2xl bg-[#0F111A] border border-white/[0.1] overflow-hidden gpu-modal-enter my-auto">
        <div className="p-5 sm:p-6 border-b border-white/[0.07] flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#F59E0B] font-medium tabular-nums">
              <span>{media.titleAr}</span>
              <span aria-hidden="true">·</span>
              <span>الفصل {chapter.number}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {chapter.titleAr}
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A6B8]">
              {chapter.titleEn} · {chapter.titleJp}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل الفصل"
            className="w-10 h-10 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] flex items-center justify-center text-white shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#D1D5E0] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
              <span>تاريخ النشر: {chapter.releaseDate}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#A1A6B8]" aria-hidden="true" />
              <span>عدد الصفحات: {chapter.pagesCount} صفحة</span>
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-[#A1A6B8]">نبذة الفصل</h3>
            <p className="text-sm sm:text-base text-[#E2E4EC] leading-relaxed">
              {chapter.synopsis}
            </p>
          </div>

          {/* Claude Integration Slot Placeholder for Manga Chapter Pages */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#07080C] border border-dashed border-[#F59E0B]/35 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <BookOpen className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>جاهز لربط صفحات الفصل (Claude Integration Slot)</span>
              </div>
              <span className="text-[11px] text-[#F59E0B] tabular-nums">
                mediaService.fetchMangaChapterPages
              </span>
            </div>
            <p className="text-xs text-[#A1A6B8] leading-relaxed tabular-nums">
              نقطة تكامل مجهزة لاستقبال صور صفحات الفصل {chapter.number} ({slotInfo?.expectedPagesCount ?? chapter.pagesCount} صفحة) وعرضها في القارئ لاحقاً.
            </p>
          </div>
        </div>

        <div className="p-4 sm:px-6 border-t border-white/[0.07] bg-[#07080C]/60 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onToggleRead(chapter, !isRead)}
            className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium inline-flex items-center gap-2 border transition-colors cursor-pointer ${
              isRead
                ? 'bg-[#F59E0B]/15 border-[#F59E0B]/40 text-[#F59E0B]'
                : 'bg-[#0F111A] hover:bg-[#161926] border-white/[0.1] text-white'
            }`}
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>{isRead ? 'تمت القراءة' : 'تحديد كفصل مقروء'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => onChangeChapter(chapter.number - 1)}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0F111A] hover:bg-[#161926] border border-white/[0.08] disabled:opacity-35 disabled:pointer-events-none text-xs sm:text-sm font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
              <span>السابق</span>
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => onChangeChapter(chapter.number + 1)}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#E11D48] hover:bg-[#FF2E54] disabled:opacity-35 disabled:pointer-events-none text-xs sm:text-sm font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>التالي</span>
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});
