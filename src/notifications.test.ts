import { test } from "node:test";
import assert from "node:assert/strict";
import { buildAttendanceNotification } from "./notifications";

test("No notification for complete attendance", () => {
  const result = buildAttendanceNotification({
    name: "Employee A",
    checkIn: "09:00",
    checkOut: "17:00"
  });

  assert.equal(result, null);
});

test("Notification for missing check-out", () => {
  const result = buildAttendanceNotification({
    name: "Employee B",
    checkIn: "09:00",
    checkOut: null
  });

  assert.ok(result);
  assert.match(result, /Missing Check-out/);
});

test("Notification for missing check-in", () => {
  const result = buildAttendanceNotification({
    name: "Employee C",
    checkIn: null,
    checkOut: "17:00"
  });

  assert.ok(result);
  assert.match(result, /Missing Check-in/);
});

test("Notification for both missing", () => {
  const result = buildAttendanceNotification({
    name: "Employee D",
    checkIn: null,
    checkOut: null
  });

  assert.ok(result);
  assert.match(result, /Missing Check-in and Check-out/);
});