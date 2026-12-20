import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";
import { SCHOOL_INFO } from "@/data/portalData";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f3f7fa] px-4 py-12" dir="rtl">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-petrol-100 bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-petrol-50 p-2 ring-1 ring-petrol-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SCHOOL_INFO.logoUrl}
              alt={SCHOOL_INFO.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-petrol-50 px-2.5 py-0.5 text-[11px] font-semibold text-petrol-700">
              <BarChart3 className="h-3 w-3" />
              <span>{SCHOOL_INFO.stage}</span>
            </div>
            <h1 className="text-2xl font-bold text-petrol-900">
              {SCHOOL_INFO.portalTitle}
            </h1>
            <p className="text-sm text-slate-500">{SCHOOL_INFO.name}</p>
          </div>
        </div>

        <p className="mb-8 text-sm leading-loose text-slate-600">
          {SCHOOL_INFO.description}. تتيح هذه اللوحة استعراض الشواهد الرقمية
          مباشرة داخل نافذة عرض مدمجة دون مغادرة المنصة، مع إمكانية التنقل بـ
          «التالي» و«السابق» بين شواهد المؤشر الواحد، ومتابعة نسب اكتمال المؤشرات.
        </p>

        <div className="mb-8 grid grid-cols-1 gap-4 rounded-3xl border border-petrol-100 bg-petrol-50/50 p-6 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs text-slate-500">مديرة المدرسة</p>
            <p className="mt-1 font-bold text-petrol-900">
              {SCHOOL_INFO.principal}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">وكيلة المرحلة</p>
            <p className="mt-1 font-bold text-petrol-900">
              {SCHOOL_INFO.vicePrincipal}
            </p>
          </div>
          <div className="sm:col-span-2 border-t border-petrol-100 pt-3">
            <p className="text-xs text-slate-500">إعداد وتنظيم</p>
            <p className="mt-1 font-bold text-petrol-900">
              {SCHOOL_INFO.preparedBy}
            </p>
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-petrol-700 to-petrol-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-petrol-800 hover:to-petrol-600"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة إلى لوحة التحكم</span>
        </Link>
      </div>
    </main>
  );
}
