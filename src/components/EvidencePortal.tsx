"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Eye,
  ChevronLeft,
  Info,
  Sparkles,
  Building2,
  BookOpen,
  Award,
  ShieldCheck,
  FolderOpen,
  Layers,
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

  const getIndicatorItems = (ind: IndicatorItem): EvidenceItem[] => {
    if (ind.evidences.length > 0) return ind.evidences;
    return [
      {
        id: ind.folderId,
        title: `شواهد مؤشر (${ind.code})`,
        type: "folder",
        url: ind.folderUrl,
        driveId: ind.folderId,
      },
    ];
  };

  const activeItems = selectedIndicator
    ? getIndicatorItems(selectedIndicator)
    : [];

  return (
    <div
      className="min-h-screen bg-[#f4f8fb] text-slate-800"
      dir="rtl"
    >
      {/* الهيدر الزجاجي العصري */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1 shadow-sm ring-1 ring-slate-200/70">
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

      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-9">
        {/* الواجهة الرئيسية (Hero) بتصميم ناعم وعصري */}
        <section className="relative mb-8 overflow-hidden rounded-[2rem] border border-petrol-100 bg-white p-6 shadow-[0_12px_40px_-15px_rgba(33,70,92,0.12)] sm:p-9">
          {/* لمسات لونية ناعمة في الخلفية */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-petrol-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-64 w-64 rounded-full bg-sky-100/70 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-petrol-200/80 bg-petrol-50 px-3.5 py-1.5 text-xs font-semibold text-petrol-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{SCHOOL_INFO.stage} • {SCHOOL_INFO.academicYear}</span>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-petrol-900 sm:text-4xl">
                  {SCHOOL_INFO.portalTitle}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {SCHOOL_INFO.description} — تجربة تفاعلية هادئة لاستعراض الشواهد
                  والوثائق مباشرة داخل المنصة بكل سلاسة.
                </p>
              </div>

              {/* شريط الأسماء بأسلوب بطاقات مصغرة أنيقة */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2 text-xs sm:text-sm">
                  <span className="text-slate-500">إعداد وتنظيم: </span>
                  <strong className="font-bold text-petrol-900">
                    {SCHOOL_INFO.preparedBy}
                  </strong>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2 text-xs sm:text-sm">
                  <span className="text-slate-500">إشراف: </span>
                  <strong className="font-bold text-petrol-900">
                    {SCHOOL_INFO.supervisedBy}
                  </strong>
                </div>
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-2 text-xs sm:text-sm">
                  <span className="text-slate-500">وكيلة المرحلة: </span>
                  <strong className="font-bold text-petrol-900">
                    {SCHOOL_INFO.vicePrincipal}
                  </strong>
                </div>
              </div>
            </div>

            {/* الإحصائيات بتصميم عصري ناعم */}
            <div className="grid grid-cols-3 gap-3 sm:min-w-[320px]">
              <div className="rounded-2xl border border-petrol-100 bg-gradient-to-b from-petrol-50/80 to-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-petrol-100 text-petrol-700">
                  <Layers className="h-4 w-4" />
                </div>
                <p className="text-2xl font-extrabold text-petrol-900">
                  {PORTAL_DOMAINS.length}
                </p>
                <p className="text-xs font-medium text-slate-500">المجالات</p>
              </div>
              <div className="rounded-2xl border border-petrol-100 bg-gradient-to-b from-sky-50/80 to-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-petrol-700">
                  <FolderOpen className="h-4 w-4" />
                </div>
                <p className="text-2xl font-extrabold text-petrol-900">
                  {totalStandards}
                </p>
                <p className="text-xs font-medium text-slate-500">المعايير</p>
              </div>
              <div className="rounded-2xl border border-petrol-100 bg-gradient-to-b from-petrol-50/80 to-white p-4 text-center shadow-sm">
                <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-petrol-700 text-white">
                  <Award className="h-4 w-4" />
                </div>
                <p className="text-2xl font-extrabold text-petrol-900">
                  {totalIndicators}
                </p>
                <p className="text-xs font-medium text-slate-500">المؤشرات</p>
              </div>
            </div>
          </div>
        </section>

        {/* شريط التبويبات الأفقي للمجالات (أسهل وأكثر عصرية من القوائم الجامدة) */}
        <section className="mb-6 flex flex-wrap gap-2.5">
          {PORTAL_DOMAINS.map((domain) => {
            const active = domain.id === selectedDomainId;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => {
                  setSelectedDomainId(domain.id);
                  setSelectedStandard("الكل");
                  setSelectedIndicator(null);
                }}
                className={`group flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-bold transition-all ${
                  active
                    ? "bg-gradient-to-l from-petrol-700 to-petrol-500 text-white shadow-md shadow-petrol-500/20"
                    : "border border-slate-200/80 bg-white text-slate-700 hover:border-petrol-300 hover:bg-petrol-50/50"
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-petrol-50 text-petrol-700 group-hover:bg-petrol-100"
                  }`}
                >
                  {DOMAIN_ICONS[domain.id] ?? <Layers className="h-4 w-4" />}
                </span>
                <span>{domain.title}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {domain.indicators.length}
                </span>
              </button>
            );
          })}
        </section>

        {/* شريط المسار والبحث والفلترة */}
        <section className="mb-6 rounded-3xl border border-slate-200/70 bg-white p-4 shadow-sm sm:p-5">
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
                الرئيسية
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

        {/* شبكة بطاقات المؤشرات العصرية */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredIndicators.map((ind) => (
            <article
              key={ind.id}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-petrol-300 hover:shadow-lg hover:shadow-petrol-500/10"
            >
              <div>
                <div className="mb-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-petrol-50 px-3 py-1 text-xs font-semibold text-petrol-700 ring-1 ring-inset ring-petrol-200/60">
                    {ind.standard}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold tracking-wide text-slate-600">
                    {ind.code}
                  </span>
                </div>
                <h3 className="text-sm font-bold leading-relaxed text-petrol-900 sm:text-[15px]">
                  {ind.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <FolderOpen className="h-3.5 w-3.5 text-petrol-500" />
                  {ind.evidences.length > 0
                    ? `${ind.evidences.length} شاهد`
                    : "مجلد الشواهد"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIndicator(ind);
                    setViewerIndex(0);
                  }}
                  className="flex items-center gap-1.5 rounded-2xl bg-petrol-50 px-4 py-2 text-xs font-bold text-petrol-700 transition group-hover:bg-petrol-700 group-hover:text-white sm:text-sm"
                >
                  <Eye className="h-4 w-4" />
                  <span>عرض الشواهد</span>
                </button>
              </div>
            </article>
          ))}
        </section>

        {filteredIndicators.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
            لا توجد مؤشرات مطابقة لعبارة البحث الحالية.
          </div>
        )}
      </main>

      {/* تذييل بسيط وأنيق */}
      <footer className="mt-12 border-t border-slate-200/70 bg-white/70 py-6 text-center text-xs text-slate-500">
        <p className="font-medium text-petrol-800">
          {SCHOOL_INFO.name} — {SCHOOL_INFO.portalTitle} ({SCHOOL_INFO.stage})
        </p>
        <p className="mt-1">
          إعداد وتنظيم: <strong className="text-slate-700">{SCHOOL_INFO.preparedBy}</strong> • إشراف:{" "}
          <strong className="text-slate-700">{SCHOOL_INFO.supervisedBy}</strong>
        </p>
      </footer>

      {selectedIndicator && viewerIndex !== null && activeItems.length > 0 && (
        <EvidenceViewerModal
          indicator={selectedIndicator}
          items={activeItems}
          currentIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onChangeIndex={(newIdx) => setViewerIndex(newIdx)}
        />
      )}
    </div>
  );
}
