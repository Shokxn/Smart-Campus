import { describe, expect, it } from 'vitest';
import { checkAvailability } from './checkAvailability';
import { SAMPLE_ROOMS } from './sampleData';
import type { Room } from './types';

const [roomA101, roomB202, roomC303] = SAMPLE_ROOMS;

describe('checkAvailability', () => {
  it('rejects a start time that is not after the current time', () => {
    const res = checkAvailability(roomB202, 540, 500, 560);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('must be after the current time');
  });

  it('rejects a start time equal to the current time', () => {
    const res = checkAvailability(roomB202, 540, 540, 600);
    expect(res.available).toBe(false);
  });

  it('rejects an interval where start equals end', () => {
    const res = checkAvailability(roomB202, 480, 600, 600);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('Invalid time interval');
  });

  it('rejects an interval where start is after end', () => {
    const res = checkAvailability(roomB202, 480, 660, 600);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('Invalid time interval');
  });

  it('rejects a 121-minute booking with an actionable validation message', () => {
    const res = checkAvailability(roomB202, 540, 600, 721);
    expect(res.available).toBe(false);
    expect(res.reason).toBe(
      'Requested duration is 121 minutes, which exceeds the 120-minute (2-hour) maximum by 1 minute(s). Please shorten the booking to 120 minutes or less.'
    );
  });

  it('regression: 121-minute rejection leaves existing room bookings unchanged', () => {
    const snapshot = structuredClone(roomA101);
    const res = checkAvailability(roomA101, 540, 660, 781);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('exceeds the 120-minute (2-hour) maximum');
    expect(roomA101).toEqual(snapshot);
  });

  it('accepts an exactly 120-minute booking as Available', () => {
    const res = checkAvailability(roomB202, 540, 600, 720);
    expect(res).toEqual({ available: true, reason: '' });
  });

  it('rejects any booking in a blocked room', () => {
    const res = checkAvailability(roomC303, 540, 600, 660);
    expect(res.available).toBe(false);
    expect(res.reason).toBe(
      'This room is currently blocked and cannot be booked.'
    );
  });

  it('rejects a request that overlaps an existing booking', () => {
    const res = checkAvailability(roomA101, 540, 630, 690);
    expect(res.available).toBe(false);
    expect(res.reason).toBe(
      'Overlaps existing booking 10:00–11:00 (Intro to CS).'
    );
  });

  it('accepts a request that touches an existing booking end', () => {
    const res = checkAvailability(roomA101, 540, 660, 720);
    expect(res).toEqual({ available: true, reason: '' });
  });

  it('accepts a request that touches an existing booking start', () => {
    const res = checkAvailability(roomA101, 480, 540, 600);
    expect(res).toEqual({ available: true, reason: '' });
  });

  it('does not mutate the room or its bookings', () => {
    const snapshot = structuredClone(roomA101);
    checkAvailability(roomA101, 540, 630, 690);
    checkAvailability(roomA101, 540, 660, 720);
    expect(roomA101).toEqual(snapshot);
  });

  it('rejects a negative start time', () => {
    const res = checkAvailability(roomB202, 540, -10, 60);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('Invalid time interval');
  });

  it('rejects an end time beyond 1440', () => {
    const res = checkAvailability(roomB202, 540, 1380, 1500);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('Invalid time interval');
  });

  it('rejects NaN start or end', () => {
    const res = checkAvailability(roomB202, 540, NaN, 600);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('Invalid time interval');
  });

  it('rejects non-integer start or end', () => {
    const res = checkAvailability(roomB202, 540, 600.5, 720);
    expect(res.available).toBe(false);
    expect(res.reason).toContain('Invalid time interval');
  });

  it('rejects when an existing booking is fully inside the requested interval', () => {
    const room: Room = {
      id: 'D404',
      name: 'Room D404',
      building: 'Building D',
      capacity: 40,
      blocked: false,
      bookings: [{ start: 600, end: 660, label: 'Seminar' }],
    };
    const res = checkAvailability(room, 540, 580, 700);
    expect(res.available).toBe(false);
    expect(res.reason).toBe(
      'Overlaps existing booking 10:00–11:00 (Seminar).'
    );
  });
});
