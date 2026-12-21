"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Eye,
  ChevronLeft,
  Info,
  Building2,
  BookOpen,
  Award,
  ShieldCheck,
  FolderOpen,
  Layers,
  CheckCircle2,
  BarChart3,
  Circle,
} from "lucide-react";
import { PORTAL_DOMAINS, SCHOOL_INFO } from "@/data/portalData";
import { EvidenceItem, IndicatorItem } from "@/types/portal";
import EvidenceViewerModal from "./EvidenceViewerModal";

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  "school-management": <Building2 className="h-4 w-4" />,
  "teaching-and-learning": <BookOpen className="h-4 w-4" />,
  "learning-outcomes": <Award className="h-4 w-4" />,
  "school-environment": <ShieldCheck className="h-4 w-4" />,
};

export default function EvidencePortal() {
  const [selectedDomainId, setSelectedDomainId] = useState<string>(
    PORTAL_DOMAINS[0]?.id ?? ""
  );
  const [selectedStandard, setSelectedStandard] = useState<string>("الكل");
  const [selectedIndicator, setSelectedIndicator] =
    useState<IndicatorItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [reviewedIds, setReviewedIds] = useState<string[]>([]);

  // Cache for automatically fetched folder files
  const [filesCache, setFilesCache] = useState<Record<string, EvidenceItem[]>>({});
  const [loadingFolder, setLoadingFolder] = useState(false);

  // تحميل المؤشرات المكتملة من قاعدة البيانات السحابية
  useEffect(() => {
    const loadCompleted = async () => {
      try {
        const res = await fetch("/api/completed", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.completed)) {
            setReviewedIds(data.completed);
          }
        }
      } catch {
        // ignore fetch errors
      }
    };
    loadCompleted();
  }, []);

  // حفظ حالة المؤشر (مكتمل / غير مكتمل) في قاعدة البيانات السحابية
  const toggleReviewed = (indicatorId: string) => {
    setReviewedIds((prev) => {
      const next = prev.includes(indicatorId)
        ? prev.filter((id) => id !== indicatorId)
        : [...prev, indicatorId];
      fetch("/api/completed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: next }),
      }).catch(() => {
        // ignore save errors
      });
      return next;
    });
  };

  const openIndicatorViewer = async (ind: IndicatorItem) => {
    setSelectedIndicator(ind);
    setViewerIndex(0);

    if (ind.evidences.length > 0) {
      setFilesCache((prev) => ({ ...prev, [ind.folderId]: ind.evidences }));
      return;
    }

    if (filesCache[ind.folderId] && filesCache[ind.folderId].length > 0) {
      return;
    }

    setLoadingFolder(true);
    try {
      const res = await fetch(`/api/folder?folderId=${encodeURIComponent(ind.folderId)}`);
      const data = await res.json();
      if (Array.isArray(data.files) && data.files.length > 0) {
        setFilesCache((prev) => ({ ...prev, [ind.folderId]: data.files }));
      } else {
        // Fallback to embedded folder view if Drive didn't return items
        setFilesCache((prev) => ({
          ...prev,
          [ind.folderId]: [
            {
              id: ind.folderId,
              title: `شواهد مؤشر (${ind.code})`,
              type: "folder",
              url: ind.folderUrl,
              driveId: ind.folderId,
            },
          ],
        }));
      }
    } catch {
      setFilesCache((prev) => ({
        ...prev,
        [ind.folderId]: [
          {
            id: ind.folderId,
            title: `شواهد مؤشر (${ind.code})`,
            type: "folder",
            url: ind.folderUrl,
            driveId: ind.folderId,
          },
        ],
      }));
    } finally {
      setLoadingFolder(false);
    }
  };

  const activeDomain = useMemo(
    () =>
      PORTAL_DOMAINS.find((d) => d.id === selectedDomainId) ??
      PORTAL_DOMAINS[0],
    [selectedDomainId]
  );

  const standards = useMemo(() => {
    if (!activeDomain) return [];
    return [
      "الكل",
      ...Array.from(new Set(activeDomain.indicators.map((i) => i.standard))),
    ];
  }, [activeDomain]);

  const totalIndicators = useMemo(
    () => PORTAL_DOMAINS.reduce((acc, d) => acc + d.indicators.length, 0),
    []
  );

  const totalStandards = useMemo(() => {
    const s = new Set<string>();
    PORTAL_DOMAINS.forEach((d) =>
      d.indicators.forEach((i) => s.add(`${d.id}-${i.standard}`))
    );
    return s.size;
  }, []);

  const overallReviewed = reviewedIds.length;
  const overallPercent =
    totalIndicators > 0
      ? Math.round((overallReviewed / totalIndicators) * 100)
      : 0;

  const filteredIndicators = useMemo(() => {
    if (!activeDomain) return [];
    const q = searchQuery.trim().toLowerCase();
    return activeDomain.indicators.filter((ind) => {
      const matchStandard =
        selectedStandard === "الكل" || ind.standard === selectedStandard;
      const matchQuery =
        !q ||
        ind.title.toLowerCase().includes(q) ||
        ind.standard.toLowerCase().includes(q) ||
        ind.code.toLowerCase().includes(q);
      return matchStandard && matchQuery;
    });
  }, [activeDomain, searchQuery, selectedStandard]);

  const activeItems = selectedIndicator
    ? filesCache[selectedIndicator.folderId] || []
    : [];

  return (
    <div className="min-h-screen bg-[#f3f7fa] text-slate-800" dir="rtl">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1 shadow-sm ring-1 ring-slate-200/80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SCHOOL_INFO.logoUrl}
                alt={SCHOOL_INFO.name}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-base font-bold text-petrol-900 sm:text-lg">
                {SCHOOL_INFO.portalTitle}
              </h1>
              <p className="text-xs text-slate-500">
                {SCHOOL_INFO.name} • {SCHOOL_INFO.stage}
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="flex items-center gap-2 rounded-full border border-petrol-200 bg-petrol-50/70 px-4 py-2 text-xs font-semibold text-petrol-800 transition hover:bg-petrol-100 sm:text-sm"
          >
            <Info className="h-4 w-4 text-petrol-600" />
            <span>عن البوابة</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-7 sm:px-6 sm:py-8">
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-l from-[#163344] via-[#255F80] to-[#355D7B] p-6 text-white shadow-xl shadow-petrol-900/15 sm:p-8">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#84AEC9]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-[#BDCDDD]/15 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-sky-100 backdrop-blur">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>لوحة متابعة التقويم المدرسي • {SCHOOL_INFO.academicYear}</span>
              </span>

              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {SCHOOL_INFO.portalTitle} — {SCHOOL_INFO.stage}
              </h2>
              <p className="text-sm leading-relaxed text-sky-100/90 sm:text-base">
                {SCHOOL_INFO.description}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-xs backdrop-blur sm:text-sm">
                  <span className="text-sky-100/80">مديرة المدرسة: </span>
                  <strong className="font-bold text-white">
                    {SCHOOL_INFO.principal}
                  </strong>
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-xs backdrop-blur sm:text-sm">
                  <span className="text-sky-100/80">وكيلة المرحلة: </span>
                  <strong className="font-bold text-white">
                    {SCHOOL_INFO.vicePrincipal}
                  </strong>
                </div>
              </div>
            </div>

            <div className="w-full max-w-sm rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-semibold text-sky-100">مؤشر اكتمال المراجعة</span>
                <span className="text-xl font-extrabold text-white">
                  {overallPercent}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-[#BDCDDD] to-white transition-all duration-500"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-white/10 px-2 py-2.5">
                  <p className="text-lg font-extrabold">{PORTAL_DOMAINS.length}</p>
                  <p className="text-[11px] text-sky-100/90">المجالات</p>
                </div>
                <div className="rounded-2xl bg-white/10 px-2 py-2.5">
                  <p className="text-lg font-extrabold">{totalStandards}</p>
                  <p className="text-[11px] text-sky-100/90">المعايير</p>
                </div>
                <div className="rounded-2xl bg-white/10 px-2 py-2.5">
                  <p className="text-lg font-extrabold">
                    {overallReviewed}/{totalIndicators}
                  </p>
                  <p className="text-[11px] text-sky-100/90">المكتملة</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {PORTAL_DOMAINS.map((domain) => {
            const active = domain.id === selectedDomainId;
            const total = domain.indicators.length;
            const done = domain.indicators.filter((i) =>
              reviewedIds.includes(i.id)
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => {
                  setSelectedDomainId(domain.id);
                  setSelectedStandard("الكل");
                  setSelectedIndicator(null);
                }}
                className={`group flex flex-col justify-between rounded-3xl border p-4 text-right transition-all ${
                  active
                    ? "border-petrol-500 bg-white shadow-lg shadow-petrol-500/10 ring-2 ring-petrol-500/20"
                    : "border-slate-200/80 bg-white hover:border-petrol-300 hover:shadow-md"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl transition ${
                      active
                        ? "bg-petrol-700 text-white"
                        : "bg-petrol-50 text-petrol-700 group-hover:bg-petrol-100"
                    }`}
                  >
                    {DOMAIN_ICONS[domain.id] ?? <Layers className="h-4 w-4" />}
                  </span>
                  <span className="rounded-full bg-petrol-50 px-2.5 py-1 text-xs font-bold text-petrol-800">
                    {pct}%
                  </span>
                </div>

                <div className="mt-3">
                  <h3 className="text-sm font-bold text-petrol-900">
                    {domain.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {done} من {total} مؤشر تمت مراجعته
                  </p>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      active ? "bg-petrol-700" : "bg-petrol-400"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </section>

        <section className="rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
              <button
                type="button"
                onClick={() => {
                  setSelectedIndicator(null);
                  setSelectedStandard("الكل");
                }}
                className="hover:text-petrol-700"
              >
                لوحة التحكم
              </button>
              <ChevronLeft className="h-4 w-4" />
              <span className="font-bold text-petrol-900">
                {activeDomain.title}
              </span>
              {selectedStandard !== "الكل" && (
                <>
                  <ChevronLeft className="h-4 w-4" />
                  <span className="text-petrol-600">{selectedStandard}</span>
                </>
              )}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحثي برمز المؤشر أو نصه..."
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 py-2.5 pr-10 pl-4 text-sm transition focus:border-petrol-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-petrol-100"
              />
            </div>
          </div>

          {standards.length > 2 && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
              {standards.map((std) => (
                <button
                  key={std}
                  type="button"
                  onClick={() => setSelectedStandard(std)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedStandard === std
                      ? "bg-petrol-800 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-petrol-200 hover:bg-petrol-50 hover:text-petrol-800"
                  }`}
                >
                  {std}
                </button>
              ))}
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredIndicators.map((ind) => {
            const isReviewed = reviewedIds.includes(ind.id);
            const cachedCount = filesCache[ind.folderId]?.length;
            return (
              <article
                key={ind.id}
                className={`group flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                  isReviewed
                    ? "border-petrol-400/70 ring-1 ring-petrol-100"
                    : "border-slate-200/80 hover:border-petrol-300"
                }`}
              >
                <div>
                  <div className="mb-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-petrol-50 px-3 py-1 text-xs font-semibold text-petrol-700 ring-1 ring-inset ring-petrol-200/60">
                      {ind.standard}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold tracking-wide text-slate-600">
                        {ind.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleReviewed(ind.id)}
                        title={
                          isReviewed
                            ? "إلغاء تحديد كمكتمل"
                            : "تحديد المؤشر كمكتمل"
                        }
                        className={`transition ${
                          isReviewed
                            ? "text-petrol-700"
                            : "text-slate-300 hover:text-petrol-500"
                        }`}
                      >
                        {isReviewed ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : (
                          <Circle className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>
                  <h3 className="text-sm font-bold leading-relaxed text-petrol-900 sm:text-[15px]">
                    {ind.title}
                  </h3>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <FolderOpen className="h-3.5 w-3.5 text-petrol-500" />
                    {cachedCount
                      ? `${cachedCount} شاهد`
                      : isReviewed
                      ? "تمت المراجعة"
                      : "مجلد الشواهد"}
                  </span>
                  <button
                    type="button"
                    onClick={() => openIndicatorViewer(ind)}
                    className="flex items-center gap-1.5 rounded-2xl bg-petrol-50 px-4 py-2 text-xs font-bold text-petrol-700 transition group-hover:bg-petrol-700 group-hover:text-white sm:text-sm"
                  >
                    <Eye className="h-4 w-4" />
                    <span>عرض الشواهد</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {filteredIndicators.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            لا توجد مؤشرات مطابقة لعبارة البحث الحالية.
          </div>
        )}
      </main>

      <footer className="mt-12 border-t border-slate-200/80 bg-white py-7 text-center">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-sm font-bold text-petrol-900">
            {SCHOOL_INFO.name} — {SCHOOL_INFO.portalTitle} ({SCHOOL_INFO.stage})
          </p>
          <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-petrol-50 px-4 py-1.5 text-xs font-semibold text-petrol-800 sm:text-sm">
            <span>إعداد وتنظيم:</span>
            <strong>{SCHOOL_INFO.preparedBy}</strong>
          </p>
        </div>
      </footer>

      {selectedIndicator && viewerIndex !== null && (
        <EvidenceViewerModal
          indicator={selectedIndicator}
          items={activeItems}
          loading={loadingFolder}
          currentIndex={viewerIndex}
          isReviewed={reviewedIds.includes(selectedIndicator.id)}
          onToggleReviewed={toggleReviewed}
          onClose={() => setViewerIndex(null)}
          onChangeIndex={(newIdx) => setViewerIndex(newIdx)}
        />
      )}
    </div>
  );
}
