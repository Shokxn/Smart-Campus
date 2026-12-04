import type { Room } from './types';
import { DAY_END, MAX_DURATION, minutesToLabel } from './availability';

export interface AvailabilityResult {
  available: boolean;
  reason: string;
}

export function checkAvailability(
  room: Room,
  now: number,
  start: number,
  end: number
): AvailabilityResult {
  // AC1: validate interval bounds
  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    end > DAY_END ||
    start >= end
  ) {
    return {
      available: false,
      reason:
        `Invalid time interval. Start and end must be between 0 and ${DAY_END}, and start must be before end.`,
    };
  }

  // AC1: start must be strictly after the current time
  if (start <= now) {
    return {
      available: false,
      reason: `Start time (${minutesToLabel(start)}) must be after the current time (${minutesToLabel(now)}).`,
    };
  }

  // AC2: reject bookings longer than 120 minutes (exactly 120 is allowed)
  const duration = end - start;
  if (duration > MAX_DURATION) {
    return {
      available: false,
      reason: `Requested duration is ${duration} minutes, which exceeds the ${MAX_DURATION}-minute (2-hour) maximum by ${duration - MAX_DURATION} minute(s). Please shorten the booking to ${MAX_DURATION} minutes or less.`,
    };
  }

  // AC3: reject when room is blocked
  if (room.blocked) {
    return {
      available: false,
      reason: 'This room is currently blocked and cannot be booked.',
    };
  }

  // AC4: reject overlap with existing bookings (touching endpoints allowed)
  for (const b of room.bookings) {
    const overlaps = start < b.end && b.start < end;
    if (overlaps) {
      return {
        available: false,
        reason: `Overlaps existing booking ${minutesToLabel(b.start)}–${minutesToLabel(b.end)}${b.label ? ` (${b.label})` : ''}.`,
      };
    }
  }

  return { available: true, reason: '' };
}
