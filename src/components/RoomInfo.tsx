import { Ban, Users, Building2, CalendarClock } from 'lucide-react';
import { minutesToLabel } from '@/lib/availability';
import type { Room } from '@/lib/types';

interface RoomInfoProps {
  room: Room;
}

export function RoomInfo({ room }: RoomInfoProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{room.name}</h3>
          <div className="mt-1 flex flex-wrap gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4" /> {room.building}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4" /> Capacity {room.capacity}
            </span>
          </div>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            room.blocked
              ? 'bg-rose-100 text-rose-700'
              : 'bg-emerald-100 text-emerald-700'
          }`}
        >
          {room.blocked ? <Ban className="w-3.5 h-3.5" /> : <CheckMark />}
          {room.blocked ? 'Blocked' : 'Open'}
        </div>
      </div>

      {/* Existing bookings list */}
      <div className="mt-5">
        <p className="mb-2 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600">
          <CalendarClock className="w-4 h-4" /> Existing bookings
        </p>
        {room.bookings.length === 0 ? (
          <p className="text-sm text-slate-400">No existing bookings for this room.</p>
        ) : (
          <ul className="space-y-2">
            {room.bookings
              .slice()
              .sort((a, b) => a.start - b.start)
              .map((b, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-sky-50 border border-sky-100 px-3 py-2"
                >
                  <span className="text-sm font-medium text-sky-800">
                    {minutesToLabel(b.start)} – {minutesToLabel(b.end)}
                  </span>
                  {b.label && (
                    <span className="text-xs text-sky-600">{b.label}</span>
                  )}
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function CheckMark() {
  return (
    <svg
      className="w-3.5 h-3.5"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z"
        clipRule="evenodd"
      />
    </svg>
  );
}
