"use client";

import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { GroupFormModal } from "./GroupFormModal";
import { XIcon } from "@/components/ui/icons";

type CourseOption = {
  id: number;
  name: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  courses: CourseOption[];
  schoolId?: number | null;
  onGroupCreated: () => void;
};

export function CourseSelectGroupModal({
  isOpen,
  onClose,
  courses,
  schoolId,
  onGroupCreated,
}: Props) {
  const { data: allCourses } = trpc.course.list.useQuery({}, { enabled: isOpen });
  const courseList: CourseOption[] =
    allCourses && allCourses.length > 0
      ? allCourses.map((c) => ({ id: c.id, name: c.name }))
      : courses;

  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(
    courseList.length > 0 ? courseList[0].id : null,
  );
  const [step, setStep] = useState<"select_course" | "form">(
    courseList.length === 1 ? "form" : "select_course",
  );

  if (!isOpen || courseList.length === 0) return null;

  if (step === "form" && selectedCourseId) {
    return (
      <GroupFormModal
        isOpen={isOpen}
        onClose={onClose}
        courseId={selectedCourseId}
        schoolId={schoolId}
        onSaved={onGroupCreated}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200/80 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            Adaugă o nouă grupă de studiu
          </h3>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <XIcon className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Alege cursul căruia îi aparține această cohortă de copii (~20 elevi):
        </p>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Curs Academic
          </label>
          <select
            value={selectedCourseId ?? ""}
            onChange={(e) => setSelectedCourseId(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
          >
            {courseList.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition"
          >
            Anulează
          </button>
          <button
            type="button"
            onClick={() => setStep("form")}
            className="px-4 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-xs transition"
          >
            Continuă cu detalii grupă →
          </button>
        </div>
      </div>
    </div>
  );
}
