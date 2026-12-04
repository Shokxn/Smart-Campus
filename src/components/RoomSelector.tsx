import type { Room } from '@/lib/types';

interface RoomSelectorProps {
  rooms: Room[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function RoomSelector({ rooms, selectedId, onSelect }: RoomSelectorProps) {
  return (
    <div>
      <span className="block text-sm font-semibold text-slate-700 mb-2">Room</span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {rooms.map((room) => {
          const active = room.id === selectedId;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelect(room.id)}
              className={`text-left rounded-xl border px-4 py-3 transition ${
                active
                  ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-200'
                  : 'border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-800">{room.name}</span>
                {room.blocked && (
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-600">
                    BLOCKED
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {room.building} · Cap {room.capacity}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
