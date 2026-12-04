import { DAY_END, minutesToLabel } from '@/lib/availability';
import type { Room } from '@/lib/types';

interface TimelineProps {
  room: Room;
  currentTime: number;
  candidateStart: number | null;
  candidateEnd: number | null;
}

export function Timeline({ room, currentTime, candidateStart, candidateEnd }: TimelineProps) {
  const hourTicks = Array.from({ length: 25 }, (_, i) => (i * 60));

  const bookingBlocks = room.bookings.map((b, i) => ({
    left: (b.start / DAY_END) * 100,
    width: ((b.end - b.start) / DAY_END) * 100,
    key: i,
    start: b.start,
    end: b.end,
    label: b.label,
  }));

  const currentLeft = (currentTime / DAY_END) * 100;
  const hasCandidate =
    candidateStart !== null &&
    candidateEnd !== null &&
    candidateStart >= 0 &&
    candidateEnd <= DAY_END &&
    candidateStart < candidateEnd;

  return (
    <div className="w-full">
      <div className="relative h-16 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden">
        {/* Hour grid lines */}
        {hourTicks.map((t) => (
          <div
            key={t}
            className="absolute top-0 bottom-0 border-l border-slate-200/70"
            style={{ left: `${(t / DAY_END) * 100}%` }}
          />
        ))}

        {/* Existing bookings */}
        {bookingBlocks.map((b) => {
          const fullLabel = `${minutesToLabel(b.start)}–${minutesToLabel(b.end)}${b.label ? ` · ${b.label}` : ''}`;
          return (
            <div
              key={b.key}
              className="absolute top-1 bottom-1 rounded bg-sky-500/80"
              style={{ left: `${b.left}%`, width: `${b.width}%` }}
              title={fullLabel}
              aria-label={fullLabel}
              tabIndex={0}
            />
          );
        })}

        {/* Current time marker */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-amber-500 z-10"
          style={{ left: `${currentLeft}%` }}
          title={`Now: ${minutesToLabel(currentTime)}`}
        >
          <span className="absolute -top-0 -translate-y-full text-[9px] font-bold text-amber-600 whitespace-nowrap -translate-x-1/2">
            {minutesToLabel(currentTime)}
          </span>
        </div>

        {/* Candidate interval */}
        {hasCandidate && (
          <div
            className="absolute top-1 bottom-1 rounded border-2 border-emerald-500 bg-emerald-400/30 z-10"
            style={{
              left: `${(candidateStart / DAY_END) * 100}%`,
              width: `${((candidateEnd - candidateStart) / DAY_END) * 100}%`,
            }}
            title={`Candidate: ${minutesToLabel(candidateStart)}–${minutesToLabel(candidateEnd)}`}
          />
        )}
      </div>

      {/* Hour labels */}
      <div className="relative h-5 mt-1">
        {[0, 6, 12, 18, 24].map((h) => (
          <span
            key={h}
            className="absolute text-[10px] text-slate-400 -translate-x-1/2"
            style={{ left: `${(h * 60 / DAY_END) * 100}%` }}
          >
            {minutesToLabel(h * 60)}
          </span>
        ))}
      </div>
    </div>
  );
}
