import { test } from "node:test";
import assert from "node:assert/strict";
import { getAttendanceStatus } from "./attendance";

test("Employee with complete attendance", () => {
  const result = getAttendanceStatus({
    name: "Employee A",
    checkIn: "09:00",
    checkOut: "17:00"
  });

  assert.equal(result, "Complete");
});

test("Employee missing check-out", () => {
  const result = getAttendanceStatus({
    name: "Employee B",
    checkIn: "09:00",
    checkOut: null
  });

  assert.equal(result, "Missing Check-out");
});

test("Employee missing check-in", () => {
  const result = getAttendanceStatus({
    name: "Employee C",
    checkIn: null,
    checkOut: "17:00"
  });

  assert.equal(result, "Missing Check-in");
});

test("Employee missing both records", () => {
  const result = getAttendanceStatus({
    name: "Employee D",
    checkIn: null,
    checkOut: null
  });

  assert.equal(result, "Missing Check-in and Check-out");
});