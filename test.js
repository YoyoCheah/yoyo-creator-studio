const assert = require("node:assert/strict");
const { rate, comparable } = require("./metrics");
assert.equal(rate(100, 5000), 2);
assert.equal(rate(0, 200), 0);
for (const x of ["", undefined, null, -1]) assert.equal(rate(x, 200), null);
assert.equal(rate(1, 0), null);
const rows = [
  { platform: "Reels", hours: "24" },
  { platform: "Reels", hours: 72 },
  { platform: "Douyin", hours: 24 },
];
assert.deepEqual(comparable(rows, "Reels", 24), [rows[0]]);
for (const file of ["index.html", "review.html"]) {
  const html = require("node:fs").readFileSync(file, "utf8");
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))
    new Function(m[1]);
}
console.log("Metric, cohort and script syntax checks passed.");
