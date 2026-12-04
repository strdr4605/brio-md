"use client";

export const DAYS_OF_WEEK = [
  { id: "mon", label: "Luni" },
  { id: "tue", label: "Marți" },
  { id: "wed", label: "Miercuri" },
  { id: "thu", label: "Joi" },
  { id: "fri", label: "Vineri" },
  { id: "sat", label: "Sâmbătă" },
  { id: "sun", label: "Duminică" },
];

type Props = {
  scheduleDays: string[];
  onToggleDay: (day: string) => void;
  startTime: string;
  onStartTimeChange: (val: string) => void;
  endTime: string;
  onEndTimeChange: (val: string) => void;
  required?: boolean;
};

export function CourseScheduleInputs({
  scheduleDays,
  onToggleDay,
  startTime,
  onStartTimeChange,
  endTime,
  onEndTimeChange,
  required = false,
}: Props) {
  return (
    <div className="space-y-4">
      <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
        Program & Orar
      </h3>
      <div>
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
          Zile din săptămână {required && <span className="text-rose-500">*</span>}
        </label>
        <div className="grid grid-cols-4 gap-2">
          {DAYS_OF_WEEK.map((day) => (
            <label
              key={day.id}
              className={`flex items-center justify-center px-2 py-2 border rounded-md text-xs font-bold cursor-pointer transition ${
                scheduleDays.includes(day.id)
                  ? "bg-slate-900 border-slate-900 text-white shadow-xs"
                  : "border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <input
                type="checkbox"
                checked={scheduleDays.includes(day.id)}
                onChange={() => onToggleDay(day.id)}
                className="sr-only"
              />
              {day.label}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Ora început {required && <span className="text-rose-500">*</span>}
          </label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => onStartTimeChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
            Ora sfârșit {required && <span className="text-rose-500">*</span>}
          </label>
          <input
            type="time"
            value={endTime}
            onChange={(e) => onEndTimeChange(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition"
          />
        </div>
      </div>
    </div>
  );
}
