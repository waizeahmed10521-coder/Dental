import { AppointmentRecord, PatientReview } from '../types/clinic';

const APPOINTMENTS_KEY = 'clearwater_dental_appointments_v1';
const REVIEWS_KEY = 'clearwater_dental_reviews_v1';

export function loadAppointments(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAppointments(records: AppointmentRecord[]): void {
  try {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function loadCustomReviews(): PatientReview[] {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomReviews(reviews: PatientReview[]): void {
  try {
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  } catch {
    // Ignore storage quota errors
  }
}

export function generateConfirmationCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `CW-${suffix}`;
}

export interface UpcomingDay {
  dateISO: string;
  weekdayShort: string;
  dayNumber: number;
  monthShort: string;
  fullLabel: string;
  dayOfWeek: number;
  isSaturday: boolean;
}

export function getUpcomingClinicDays(count = 14): UpcomingDay[] {
  const days: UpcomingDay[] = [];
  const base = new Date();
  let offset = 0;

  while (days.length < count && offset < 30) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    offset += 1;
    // Skip Sundays (0) since clinic is closed for regular bookings
    if (d.getDay() === 0) continue;

    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const dateISO = `${yyyy}-${mm}-${dd}`;

    days.push({
      dateISO,
      weekdayShort: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: d.getDate(),
      monthShort: d.toLocaleDateString('en-US', { month: 'short' }),
      fullLabel: d.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      dayOfWeek: d.getDay(),
      isSaturday: d.getDay() === 6,
    });
  }

  return days;
}

export function formatDateReadable(dateISO: string): string {
  const [y, m, d] = dateISO.split('-').map(Number);
  if (!y || !m || !d) return dateISO;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function parseTimeTo24Hour(timeStr: string): { hours: number; minutes: number } {
  const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return { hours: 9, minutes: 0 };
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return { hours, minutes };
}

function toICSDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00Z`
  );
}

export function downloadCalendarInvite(appt: AppointmentRecord): void {
  const [y, m, d] = appt.dateISO.split('-').map(Number);
  const { hours, minutes } = parseTimeTo24Hour(appt.timeSlot);
  const start = new Date(y, m - 1, d, hours, minutes, 0);
  const end = new Date(start.getTime() + appt.durationMinutes * 60000);

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Clearwater Dental//Appointment Booking//EN',
    'BEGIN:VEVENT',
    `UID:${appt.confirmationCode}@clearwaterdental.example`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${appt.serviceTitle} — Clearwater Dental`,
    `DESCRIPTION:Confirmation Code: ${appt.confirmationCode}\\nDoctor: ${appt.doctorName}\\nPatient: ${appt.fullName}\\nPhone: (503) 555-0194`,
    'LOCATION:420 Harborview Avenue, Suite 210, Portland, OR 97209',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `clearwater-dental-${appt.confirmationCode.toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
