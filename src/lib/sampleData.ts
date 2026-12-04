import type { Room } from './types';

export const SAMPLE_ROOMS: Room[] = [
  {
    id: 'A101',
    name: 'Room A101',
    building: 'Building A',
    capacity: 30,
    blocked: false,
    bookings: [
      { start: 600, end: 660, label: 'Intro to CS' },
      { start: 780, end: 840, label: 'Faculty Meeting' },
    ],
  },
  {
    id: 'B202',
    name: 'Room B202',
    building: 'Building B',
    capacity: 50,
    blocked: false,
    bookings: [],
  },
  {
    id: 'C303',
    name: 'Room C303',
    building: 'Building C',
    capacity: 20,
    blocked: true,
    bookings: [],
  },
];
