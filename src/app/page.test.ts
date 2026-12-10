import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const page = readFileSync(new URL("./page.tsx", import.meta.url), "utf8");
const styles = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

test("keeps the Daily page's sections and demo content", () => {
  for (const text of [
    "给生活留一点空间",
    "今天，慢一点也很好。",
    "天气",
    "今天要做",
    "日常习惯",
    "给今天的一句话",
    "早晨散步",
    "回复两条消息",
    "买些新鲜食材",
    "读书二十分钟",
    "生活的大部分，就藏在平凡的日子里。",
  ]) {
    assert.ok(page.includes(text), `missing page content: ${text}`);
  }
});

test("keeps the responsive and reduced-motion fallbacks", () => {
  assert.match(styles, /@media\s*\(max-width:\s*720px\)/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
  assert.match(styles, /@supports\s+not/);
});
