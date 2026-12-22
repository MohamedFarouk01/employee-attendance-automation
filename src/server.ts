import { db } from "./database";
import express from "express";
import { getAttendanceStatus, type Attendance } from "./attendance";

const app = express();
const PORT = 3002;

// Sample attendance data
const employees: Attendance[] = [
  {
    name: "Employee A",
    checkIn: "09:00",
    checkOut: "17:00"
  },
  {
    name: "Employee B",
    checkIn: "09:15",
    checkOut: null
  },
  {
    name: "Employee C",
    checkIn: null,
    checkOut: "17:30"
  }
];

// Health Check API
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Attendance API is running"
  });
});

// Attendance API
app.get("/attendance", (req, res) => {
  const attendanceRecords = employees.map((employee) => ({
    ...employee,
    status: getAttendanceStatus(employee)
  }));

  res.json(attendanceRecords);
});

// Attendance Summary API
app.get("/attendance/summary", (req, res) => {

  const statuses = employees.map(
    employee => getAttendanceStatus(employee)
  );

  const count = (status: string) =>
    statuses.filter(s => s === status).length;

  res.json({
    totalEmployees: employees.length,
    complete: count("Complete"),
    missingCheckIn: count("Missing Check-in"),
    missingCheckOut: count("Missing Check-out"),
    missingBoth: count("Missing Check-in and Check-out")
  });

});
// Get all registered notifications
app.get("/notifications", (req, res) => {
  try {
    const notifications = db.prepare(`
      SELECT
        id,
        employee_id AS employeeId,
        attendance_date AS date,
        notification_type AS notificationType,
        created_at AS createdAt
      FROM notifications
      ORDER BY created_at DESC, id DESC
    `).all();

    res.json({
      total: notifications.length,
      notifications
    });

  } catch (error) {
    console.error("Database error:", error);

    res.status(500).json({
      error: "Failed to retrieve notifications"
    });
  }
});
// Start Server
app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://localhost:${PORT}`);
});