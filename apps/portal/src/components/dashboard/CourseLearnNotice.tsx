"use client";

type Props = {
  learnCourseUrl: string;
};

export function CourseLearnNotice({ learnCourseUrl }: Props) {
  return (
    <div className="space-y-3">
      <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
        Materiale Didactice & Curriculum
      </h3>
      <div className="p-4 border border-slate-200/80 rounded-xl bg-slate-50 space-y-3">
        <p className="text-xs text-slate-600 leading-relaxed">
          Resursele educaționale (lecții video, documente PDF, prezentări, activități interactive și maparea pe sesiuni) sunt gestionate centralizat în platforma LMS Brio Learn.
        </p>
        <a
          href={learnCourseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-200/80 hover:border-slate-300 hover:bg-slate-100 rounded-xl shadow-2xs transition"
        >
          Manage course curriculum and study materials in Brio Learn ↗
        </a>
      </div>
    </div>
  );
}
