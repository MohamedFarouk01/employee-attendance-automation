import { test } from "node:test";
import assert from "node:assert/strict";
import { NotificationDeduplicator } from "./notificationDedup";

test("First notification should be accepted", () => {
  const dedup = new NotificationDeduplicator();

  const result = dedup.registerIfNew(
    101,
    "2026-12-22",
    "Missing Check-out"
  );

  assert.equal(result, true);
});

test("Duplicate notification should be rejected", () => {
  const dedup = new NotificationDeduplicator();

  dedup.registerIfNew(101, "2026-12-22", "Missing Check-out");

  const result = dedup.registerIfNew(
    101,
    "2026-12-22",
    "Missing Check-out"
  );

  assert.equal(result, false);
});

test("Different dates should be accepted", () => {
  const dedup = new NotificationDeduplicator();

  dedup.registerIfNew(101, "2026-12-22", "Missing Check-out");

  const result = dedup.registerIfNew(
    101,
    "2026-12-23",
    "Missing Check-out"
  );

  assert.equal(result, true);
});

test("Different notification types should be accepted", () => {
  const dedup = new NotificationDeduplicator();

  dedup.registerIfNew(101, "2026-12-22", "Missing Check-out");

  const result = dedup.registerIfNew(
    101,
    "2026-12-22",
    "Missing Check-in"
  );

  assert.equal(result, true);
});