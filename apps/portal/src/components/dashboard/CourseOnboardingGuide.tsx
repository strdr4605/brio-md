"use client";

import { useEffect, useState } from "react";
import { BookOpenIcon, ChevronDownIcon } from "@/components/ui/icons";

const STORAGE_KEY = "brio_course_onboarding_guide_hidden";

export function CourseOnboardingGuide() {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY) === "1") {
      setIsOpen(false);
    }
  }, []);

  const toggleOpen = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, next ? "0" : "1");
      }
      return next;
    });
  };

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs transition-all">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <BookOpenIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Ghid Rapid: Cum funcționează Cursurile & Grupele în Brio
            </h3>
            <p className="text-xs text-slate-500">
              Înțelege relația dintre materie, cohorte de 20 copii și catalogul de prezență.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleOpen}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center gap-1 transition"
        >
          <span>{isOpen ? "Ascunde ghidul" : "Arată ghidul"}</span>
          <ChevronDownIcon
            className={`w-4 h-4 transition-transform duration-200 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs animate-fade-in">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center">1</span>
              <span>Creează Cursul (Materia)</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Cursul definește programa didactică (ex: <em>Robotică Lego</em>, <em>Engleză Kids</em>), durata ședinței și numărul de sesiuni.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center">2</span>
              <span>Deschide Grupe (~20 copii)</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Fiecare curs poate avea una sau mai multe grupe active, cu propriul orar săptămânal, sală fizică și capacitate țintă (standard 20 copii).
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center">3</span>
              <span>Înrolează Elevii în Roster</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-[11px]">
              Apasă pe <em>&quot;Vezi Grupe&quot;</em> pentru a adăuga cei 20 de copii. Grupa va apărea automat în Catalogul de Prezență și Facturare.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
