"use client";

import React, { useEffect, useCallback } from "react";
import { X, ChevronRight, ChevronLeft, FileText, FolderOpen, CheckCircle2, Loader2 } from "lucide-react";
import { EvidenceItem, IndicatorItem } from "@/types/portal";

interface EvidenceViewerModalProps {
  indicator: IndicatorItem;
  items: EvidenceItem[];
  loading: boolean;
  currentIndex: number;
  isReviewed: boolean;
  onToggleReviewed: (indicatorId: string) => void;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export default function EvidenceViewerModal({
  indicator,
  items,
  loading,
  currentIndex,
  isReviewed,
  onToggleReviewed,
  onClose,
  onChangeIndex,
}: EvidenceViewerModalProps) {
  const total = items.length;
  const current = items[currentIndex];
  const isFirst = currentIndex <= 0;
  const isLast = currentIndex >= total - 1;

  const goPrev = useCallback(() => {
    if (!isFirst) onChangeIndex(currentIndex - 1);
  }, [currentIndex, isFirst, onChangeIndex]);

  const goNext = useCallback(() => {
    if (!isLast) onChangeIndex(currentIndex + 1);
  }, [currentIndex, isLast, onChangeIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, onClose]);

  const isFolder = current?.type === "folder";
  const isImage = current?.type === "image";

  const previewUrl = current
    ? isFolder
      ? `https://drive.google.com/embeddedfolderview?id=${current.driveId}#grid`
      : `https://drive.google.com/file/d/${current.driveId}/preview`
    : "";

  const directImageUrl = current ? `https://lh3.googleusercontent.com/d/${current.driveId}` : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-petrol-900/65 p-2 sm:p-5 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      dir="rtl"
    >
      <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/60 bg-white shadow-2xl">
        {/* رأس العارض */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-l from-petrol-50 to-white px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-petrol-600 to-petrol-900 text-white shadow-sm">
              {isFolder ? <FolderOpen className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-petrol-900 sm:text-base">
                {loading ? "جاري جلب شواهد المؤشر..." : current?.title || `شواهد مؤشر (${indicator.code})`}
              </p>
              <p className="truncate text-xs text-slate-500">
                المؤشر ({indicator.code}): {indicator.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleReviewed(indicator.id)}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                isReviewed
                  ? "bg-petrol-700 text-white shadow-sm"
                  : "border border-petrol-200 bg-white text-petrol-700 hover:bg-petrol-50"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>{isReviewed ? "تمت المراجعة" : "تحديد كمكتمل"}</span>
            </button>

            {!loading && total > 0 && (
              <span className="rounded-full border border-petrol-200 bg-petrol-50 px-3.5 py-1 text-xs font-bold text-petrol-700">
                الشاهد {currentIndex + 1} من {total}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              aria-label="إغلاق المعاينة"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* منطقة المعاينة المدمجة */}
        <div className="flex-1 overflow-auto bg-slate-50 p-3 sm:p-5">
          {loading ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-petrol-700">
              <Loader2 className="h-8 w-8 animate-spin" />
              <p className="text-sm font-semibold">جاري قراءة الشواهد تلقائياً من المجلد...</p>
            </div>
          ) : !current ? (
            <div className="flex h-full items-center justify-center text-sm text-slate-500">
              لا توجد ملفات داخل هذا المجلد حالياً.
            </div>
          ) : isImage ? (
            <div className="flex h-full w-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={directImageUrl}
                alt={current.title}
                className="max-h-full max-w-full rounded-2xl bg-white object-contain shadow-md"
              />
            </div>
          ) : (
            <iframe
              key={current.driveId}
              src={previewUrl}
              title={current.title}
              allow="autoplay; fullscreen"
              className="h-full w-full rounded-2xl border border-slate-200/80 bg-white shadow-sm"
            />
          )}
        </div>

        {/* شريط التنقل السفلي */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-white px-5 py-3.5">
          <button
            type="button"
            onClick={goPrev}
            disabled={loading || isFirst}
            className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-petrol-800 transition hover:border-petrol-300 hover:bg-petrol-50 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
            <span>السابق</span>
          </button>

          <p className="hidden text-xs text-slate-400 sm:block">
            {total <= 1
              ? "معاينة مباشرة داخل بوابة الشواهد"
              : isLast
              ? "وصلت إلى آخر شاهد في هذا المؤشر"
              : "استخدمي زر التالي أو أسهم لوحة المفاتيح للتنقل بين شواهد المؤشر"}
          </p>

          <button
            type="button"
            onClick={goNext}
            disabled={loading || isLast}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-l from-petrol-700 to-petrol-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:from-petrol-800 hover:to-petrol-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>التالي</span>
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
