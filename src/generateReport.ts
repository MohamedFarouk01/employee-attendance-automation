import PDFDocument from "pdfkit";
import { createWriteStream, mkdirSync } from "node:fs";
import { getAttendanceStatus, type Attendance } from "./attendance";

// Sample employee attendance data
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

// Create output folder
mkdirSync("output", { recursive: true });

// Create PDF document
const doc = new PDFDocument({ margin: 50 });

const stream = createWriteStream(
  "output/attendance-report.pdf"
);

doc.pipe(stream);

// Report title
doc.fontSize(20).text(
  "Employee Attendance Report",
  { align: "center" }
);

doc.moveDown();

doc.fontSize(12).text(
  "Attendance Summary",
  { underline: true }
);

doc.moveDown();
// Calculate attendance statistics
const totalEmployees = employees.length;

const complete = employees.filter(
  e => getAttendanceStatus(e) === "Complete"
).length;

const missingCheckIn = employees.filter(
  e => getAttendanceStatus(e) === "Missing Check-in"
).length;

const missingCheckOut = employees.filter(
  e => getAttendanceStatus(e) === "Missing Check-out"
).length;

const missingBoth = employees.filter(
  e => getAttendanceStatus(e) === "Missing Check-in and Check-out"
).length;

// Display summary
doc.fontSize(11);

doc.text(`Total Employees: ${totalEmployees}`);
doc.text(`Complete Attendance: ${complete}`);
doc.text(`Missing Check-in: ${missingCheckIn}`);
doc.text(`Missing Check-out: ${missingCheckOut}`);
doc.text(`Missing Both: ${missingBoth}`);

doc.moveDown();

doc.fontSize(12).text("Employee Details", {
  underline: true
});

doc.moveDown();

// Add employee records
for (const employee of employees) {

  const status = getAttendanceStatus(employee);

  doc.fontSize(11).text(
    `Employee: ${employee.name}`
  );

  doc.text(
    `Check-in: ${employee.checkIn ?? "N/A"}`
  );

  doc.text(
    `Check-out: ${employee.checkOut ?? "N/A"}`
  );

  doc.text(`Status: ${status}`);

  doc.moveDown();
}

// Finish PDF
doc.end();

stream.on("finish", () => {
  console.log("PDF Report generated successfully!");
});

stream.on("error", (error) => {
  console.error("PDF generation failed:", error);
  process.exitCode = 1;
});