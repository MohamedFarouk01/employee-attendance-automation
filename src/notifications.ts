import {
  getAttendanceStatus,
  type Attendance
} from "./attendance";

export function buildAttendanceNotification(
  record: Attendance
): string | null {

  const status = getAttendanceStatus(record);

  if (status === "Complete") {
    return null;
  }

  const message =
    `Hello ${record.name}, ` +
    `your attendance status is: ${status}. ` +
    `Please contact HR to review your attendance.`;

  return message;
}