import assert from "node:assert/strict";
import { test } from "node:test";

process.env.TZ = "America/Los_Angeles";

const { formatLocalDate, localDateKey } = await import("./local-date.ts");

test("formats a date using the local zh-CN calendar date", () => {
  const date = new Date(2026, 11, 10, 12, 0);

  assert.equal(formatLocalDate(date), "2026年12月10日星期四");
});

test("keeps the date key aligned with the local day at a UTC boundary", () => {
  const date = new Date("2026-12-10T07:30:00.000Z");

  assert.equal(date.getDate(), 9);
  assert.equal(formatLocalDate(date), "2026年12月9日星期三");
  assert.equal(localDateKey(date), "2026-12-09");
});
