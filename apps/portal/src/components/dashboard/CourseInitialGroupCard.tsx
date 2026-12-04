"use client";

type Props = {
  createInitialGroup: boolean;
  onToggle: (checked: boolean) => void;
  name: string;
  onNameChange: (val: string) => void;
  capacity: number;
  onCapacityChange: (val: number) => void;
  room: string;
  onRoomChange: (val: string) => void;
};

export function CourseInitialGroupCard({
  createInitialGroup,
  onToggle,
  name,
  onNameChange,
  capacity,
  onCapacityChange,
  room,
  onRoomChange,
}: Props) {
  return (
    <div className="p-4 border border-slate-200/80 rounded-2xl bg-slate-50 space-y-3">
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          checked={createInitialGroup}
          onChange={(e) => onToggle(e.target.checked)}
          className="mt-0.5 rounded text-slate-900 focus:ring-slate-900/20 h-4 w-4 border-slate-300"
        />
        <div>
          <span className="text-xs font-bold text-slate-900 block">
            Creează automat prima grupă de studiu (recomandat)
          </span>
          <span className="text-[11px] text-slate-500 block">
            Generează imediat o cohortă activă unde poți înrola primii elevi.
          </span>
        </div>
      </label>

      {createInitialGroup && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-200/60">
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              Nume Grupă *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Grupa 1"
              className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              Capacitate (Copii)
            </label>
            <input
              type="number"
              min={1}
              max={100}
              value={capacity}
              onChange={(e) => onCapacityChange(Number(e.target.value))}
              placeholder="20"
              className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
              Sală / Clădire
            </label>
            <input
              type="text"
              value={room}
              onChange={(e) => onRoomChange(e.target.value)}
              placeholder="ex: Sala 102"
              className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            />
          </div>
        </div>
      )}
    </div>
  );
}
