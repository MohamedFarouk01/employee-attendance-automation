import { test } from "node:test";
import assert from "node:assert/strict";
import { randomInt } from "node:crypto";
import { registerNotificationIfNew } from "./persistentNotificationDedup";

test("Database prevents duplicate notifications", () => {
  const employeeId = randomInt(1000000, 2000000000);

  const first = registerNotificationIfNew(
    employeeId,
    "2026-12-22",
    "Missing Check-out"
  );

  const second = registerNotificationIfNew(
    employeeId,
    "2026-12-22",
    "Missing Check-out"
  );

  assert.equal(first, true);
  assert.equal(second, false);
});

test("Different dates are accepted", () => {
  const employeeId = randomInt(1000000, 2000000000);

  const first = registerNotificationIfNew(
    employeeId,
    "2026-12-22",
    "Missing Check-out"
  );

  const second = registerNotificationIfNew(
    employeeId,
    "2026-12-23",
    "Missing Check-out"
  );

  assert.equal(first, true);
  assert.equal(second, true);
});