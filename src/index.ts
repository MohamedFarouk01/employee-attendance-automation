import { getAttendanceStatus, type Attendance } from "./attendance";
import { buildAttendanceNotification } from "./notifications";
import { registerNotificationIfNew } from "./persistentNotificationDedup";
type AttendanceRecord = Attendance & {
  employeeId: number;
  date: string;
};

const records: AttendanceRecord[] = [
  {
    employeeId: 101,
    name: "Employee A",
    date: "2026-12-22",
    checkIn: "09:00",
    checkOut: "17:00"
  },
  {
    employeeId: 102,
    name: "Employee B",
    date: "2026-12-22",
    checkIn: "09:15",
    checkOut: null
  },
  {
    employeeId: 102,
    name: "Employee B",
    date: "2026-12-22",
    checkIn: "09:15",
    checkOut: null
  },
  {
    employeeId: 103,
    name: "Employee C",
    date: "2026-12-22",
    checkIn: null,
    checkOut: "17:30"
  }
];

for (const record of records) {
  const status = getAttendanceStatus(record);

  console.log(`\n${record.name}: ${status}`);

  const notification = buildAttendanceNotification(record);

  if (!notification) {
    continue;
  }

  const isNew = registerNotificationIfNew(
    record.employeeId,
    record.date,
    status
  );

  if (isNew) {
    console.log(`Notification Prepared: ${notification}`);
  } else {
    console.log("Duplicate Notification Skipped");
  }
}