import test from "node:test";
import assert from "node:assert/strict";
import { tracks, storageKey } from "../tracks/index.js";
import { questions, check } from "../practice.js";
test("unique track IDs and storage keys", () => {
  assert.equal(new Set(tracks.map(storageKey)).size, tracks.length);
  assert.equal(new Set(tracks.map((t) => t.id)).size, tracks.length);
});
for (const t of tracks.filter((t) => t.available)) {
  test(t.id + " content integrity", () => {
    const n = t.domains.length;
    assert.ok(t.goals.length > t.examDay && t.examDay > t.reviewAfter);
    for (const list of [
      t.weights,
      t.lessons,
      t.labs,
      t.hints,
      t.exam.allocation,
    ])
      assert.equal(list.length, n);
    assert.ok(Math.abs(t.weights.reduce((a, b) => a + b) - 100) < 0.01);
    assert.equal(new Set(t.bank.map((q) => q.q)).size, t.bank.length);
    t.bank.forEach((q, i) => {
      assert.equal(q.id, i);
      assert.ok(
        t.domains[q.d] &&
          q.q &&
          q.why &&
          q.correct.length &&
          q.correct.every((a) => q.options.includes(a)),
      );
      assert.equal(new Set(q.options).size, q.options.length);
    });
    t.exam.allocation.forEach((size, d) =>
      assert.ok(size > 0 && t.bank.filter((q) => q.d === d).length >= size),
    );
  });
}
test("sampling and track isolation", () => {
  const exam = questions("Exam");
  assert.equal(exam.length, 53);
  assert.equal(new Set(exam.map((q) => q.id)).size, 53);
  assert.equal(new Set(questions("Diagnostic").map((q) => q.d)).size, 8);
  const old = { version: 1, day: 1, history: [], dark: false, done: [] };
  assert.equal(check(old, tracks[0].bank), old);
  assert.throws(() => check({ ...old, track: "another" }, tracks[0].bank));
});
