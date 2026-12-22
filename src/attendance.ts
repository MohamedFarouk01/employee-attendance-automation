export type Attendance = {
  name: string;
  checkIn: string | null;
  checkOut: string | null;
};

export function getAttendanceStatus(record: Attendance): string {
  if (!record.checkIn && !record.checkOut) {
    return "Missing Check-in and Check-out";
  }

  if (!record.checkIn) {
    return "Missing Check-in";
  }

  if (!record.checkOut) {
    return "Missing Check-out";
  }

  return "Complete";
}