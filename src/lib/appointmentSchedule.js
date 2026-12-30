// Shared schedule validation for appointment forms:
// Blocks past dates, Sundays, public holidays, and past time slots for today.

export const PUBLIC_HOLIDAYS = {
  // 2026
  '2026-01-01': "New Year's Day",
  '2026-01-26': 'Republic Day',
  '2026-02-15': 'Maha Shivaratri',
  '2026-03-04': 'Holi (Dhulivandan)',
  '2026-03-19': 'Gudi Padwa',
  '2026-03-21': 'Id-ul-Fitr (Ramzan Eid)',
  '2026-03-31': 'Mahavir Jayanti',
  '2026-04-03': 'Good Friday',
  '2026-04-14': 'Dr. Babasaheb Ambedkar Jayanti',
  '2026-05-01': 'Maharashtra Day',
  '2026-05-27': 'Bakri Eid (Id-ul-Zuha)',
  '2026-08-15': 'Independence Day',
  '2026-09-14': 'Ganesh Chaturthi',
  '2026-10-02': 'Mahatma Gandhi Jayanti',
  '2026-10-20': 'Dussehra (Vijayadashami)',
  '2026-11-08': 'Diwali (Laxmi Pujan)',
  '2026-11-10': 'Diwali (Balipratipada)',
  '2026-11-24': 'Guru Nanak Jayanti',
  '2026-12-25': 'Christmas Day',
  // 2027
  '2027-01-01': "New Year's Day",
  '2027-01-26': 'Republic Day',
  '2027-03-22': 'Holi (Dhulivandan)',
  '2027-03-26': 'Good Friday',
  '2027-04-08': 'Gudi Padwa',
  '2027-04-14': 'Dr. Babasaheb Ambedkar Jayanti',
  '2027-05-01': 'Maharashtra Day',
  '2027-08-15': 'Independence Day',
  '2027-10-02': 'Mahatma Gandhi Jayanti',
  '2027-12-25': 'Christmas Day',
};

export const ALL_TIME_SLOTS = [
  '07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM',
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM',
  '07:00 PM',
];

export const MORNING_TIME_SLOTS = [
  '07:00 AM', '07:30 AM', '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM',
];

export function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function validateAppointmentDate(dateStr) {
  if (!dateStr) return 'Please select an appointment date.';
  const selected = parseLocalDate(dateStr);
  if (!selected) return 'Please enter a valid date.';

  const todayStr = getTodayDateString();
  if (dateStr < todayStr) {
    return 'Past dates cannot be selected. Please choose today or a future date.';
  }

  if (selected.getDay() === 0) {
    return 'We are closed on Sundays. Please select Monday to Saturday.';
  }

  const holidayName = PUBLIC_HOLIDAYS[dateStr];
  if (holidayName) {
    return `Clinic is closed on ${holidayName}. Please select another working day.`;
  }

  return '';
}

export function parseTimeSlotToMinutes(slot) {
  if (!slot) return -1;
  const match = slot.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return -1;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function isTimeSlotPast(dateStr, slot) {
  if (!dateStr || dateStr !== getTodayDateString()) return false;
  const slotMins = parseTimeSlotToMinutes(slot);
  if (slotMins < 0) return false;
  const now = new Date();
  const currentMins = now.getHours() * 60 + now.getMinutes();
  return slotMins <= currentMins;
}

export function getAvailableTimeSlots(dateStr, isMorningOnly = false) {
  const baseSlots = isMorningOnly ? MORNING_TIME_SLOTS : ALL_TIME_SLOTS;
  if (!dateStr || dateStr !== getTodayDateString()) return baseSlots;
  return baseSlots.filter((slot) => !isTimeSlotPast(dateStr, slot));
}

export function validateAppointmentTime(dateStr, slot, isMorningOnly = false) {
  if (!slot) {
    return isMorningOnly
      ? 'Please select a preferred time (7:00 AM – 10:00 AM).'
      : 'Please select a preferred time (7:00 AM – 7:00 PM).';
  }
  if (dateStr && dateStr === getTodayDateString() && isTimeSlotPast(dateStr, slot)) {
    return 'Past time slots cannot be selected. Please choose an upcoming time.';
  }
  return '';
}
