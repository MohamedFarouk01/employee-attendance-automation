import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";

// Create a folder for our database
mkdirSync("data", { recursive: true });

// Connect to SQLite
const db = new DatabaseSync("data/attendance.db");

// Create notifications table
db.exec(`
  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id INTEGER NOT NULL,
    attendance_date TEXT NOT NULL,
    notification_type TEXT NOT NULL,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,

    UNIQUE(employee_id, attendance_date, notification_type)
  )
`);

console.log("Database initialized successfully!");

export { db };