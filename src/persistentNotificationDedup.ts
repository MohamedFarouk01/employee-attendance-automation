import { db } from "./database";

export function registerNotificationIfNew(
  employeeId: number,
  date: string,
  notificationType: string
): boolean {

  const statement = db.prepare(`
    INSERT OR IGNORE INTO notifications
    (employee_id, attendance_date, notification_type)
    VALUES (?, ?, ?)
  `);

  const result = statement.run(
    employeeId,
    date,
    notificationType
  );

  return result.changes === 1;
}