export interface Booking {
  start: number; // minutes since midnight
  end: number; // minutes since midnight
  label?: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
  bookings: Booking[];
}

export type CheckStatus = 'available' | 'unavailable' | 'idle';

export interface CheckResult {
  status: CheckStatus;
  reason?: string;
}
