import { useMemo, useState } from 'react';
import { Search, RotateCcw, Building } from 'lucide-react';
import { SAMPLE_ROOMS } from '@/lib/sampleData';
import { DAY_END, MAX_DURATION, minutesToLabel } from '@/lib/availability';
import { checkAvailability } from '@/lib/checkAvailability';
import type { CheckResult } from '@/lib/types';
import { RoomSelector } from '@/components/RoomSelector';
import { TimeField } from '@/components/TimeField';
import { RoomInfo } from '@/components/RoomInfo';
import { Timeline } from '@/components/Timeline';
import { ResultBanner } from '@/components/ResultBanner';

function parseTime(v: string): number | null {
  if (v.trim() === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

export default function App() {
  const [selectedRoomId, setSelectedRoomId] = useState(SAMPLE_ROOMS[0].id);
  const [currentTimeStr, setCurrentTimeStr] = useState('540');
  const [startStr, setStartStr] = useState('660');
  const [endStr, setEndStr] = useState('720');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const room = useMemo(
    () => SAMPLE_ROOMS.find((r) => r.id === selectedRoomId) ?? SAMPLE_ROOMS[0],
    [selectedRoomId]
  );

  const currentTime = parseTime(currentTimeStr);
  const startTime = parseTime(startStr);
  const endTime = parseTime(endStr);

  function handleCheck() {
    setSubmitted(true);

    if (startTime === null || endTime === null || currentTime === null) {
      setResult({
        status: 'unavailable',
        reason: 'Please fill in all time fields with valid numbers.',
      });
      return;
    }

    const res = checkAvailability(room, currentTime, startTime, endTime);
    setResult({
      status: res.available ? 'available' : 'unavailable',
      reason: res.available ? undefined : res.reason,
    });
  }

  function handleReset() {
    setCurrentTimeStr('540');
    setStartStr('660');
    setEndStr('720');
    setResult(null);
    setSubmitted(false);
  }

  // Field-level validation for inline feedback
  const rangeError = `Enter a number 0–${DAY_END}.`;
  const currentTimeError = submitted && currentTime === null ? rangeError : null;
  const startError = submitted && startTime === null ? rangeError : null;
  const endError = submitted && endTime === null ? rangeError : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-600 text-white">
            <Building className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-800 leading-tight">
              Smart Campus Room Availability
            </h1>
            <p className="text-xs text-slate-500">Check a time slot — no booking is saved</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-6 space-y-6">
        {/* Room selector */}
        <section>
          <RoomSelector
            rooms={SAMPLE_ROOMS}
            selectedId={selectedRoomId}
            onSelect={(id) => {
              setSelectedRoomId(id);
              setResult(null);
              setSubmitted(false);
            }}
          />
        </section>

        {/* Room info card */}
        <RoomInfo room={room} />

        {/* Timeline */}
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-700">Day timeline</h3>
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded bg-sky-500/80" /> Booked
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded border-2 border-emerald-500 bg-emerald-400/30" /> Candidate
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-0.5 h-3 bg-amber-500" /> Now
              </span>
            </div>
          </div>
          <Timeline
            room={room}
            currentTime={currentTime ?? 0}
            candidateStart={startTime}
            candidateEnd={endTime}
          />
        </section>

        {/* Input form */}
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-700 mb-4">Check a time interval</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <TimeField
              id="current-time"
              label="Current time (min)"
              value={currentTimeStr}
              onChange={setCurrentTimeStr}
              hint={`Minutes since midnight, 0–${DAY_END}`}
              error={currentTimeError}
              min={0}
              max={DAY_END}
            />
            <TimeField
              id="start-time"
              label="Start (min)"
              value={startStr}
              onChange={setStartStr}
              hint="Must be after current time"
              error={startError}
              min={0}
              max={DAY_END}
            />
            <TimeField
              id="end-time"
              label="End (min)"
              value={endStr}
              onChange={setEndStr}
              hint={`Must be after start, max +${MAX_DURATION} min`}
              error={endError}
              min={0}
              max={DAY_END}
            />
          </div>

          {/* Human-readable preview */}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-500">
            {currentTime !== null && (
              <span>Now: <strong className="text-slate-700">{minutesToLabel(currentTime)}</strong></span>
            )}
            {startTime !== null && (
              <span>Start: <strong className="text-slate-700">{minutesToLabel(startTime)}</strong></span>
            )}
            {endTime !== null && (
              <span>End: <strong className="text-slate-700">{minutesToLabel(endTime)}</strong></span>
            )}
            {startTime !== null && endTime !== null && endTime > startTime && (
              <span>Duration: <strong className="text-slate-700">{endTime - startTime} min</strong></span>
            )}
          </div>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 active:scale-[0.98]"
            >
              <Search className="w-4 h-4" />
              Check availability
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </section>

        {/* Result */}
        <ResultBanner result={result} />

        {/* Footer note */}
        <p className="text-center text-xs text-slate-400 pt-2">
          Prototype only — checking availability does not create or modify any booking.
        </p>
      </main>
    </div>
  );
}
