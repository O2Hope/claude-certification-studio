import { selected } from "./tracks/index.js";
const { bank, domains, exam, goals } = selected;
export const shuffle = (a) => {
  let b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
export const group = (d) => bank.filter((x) => x.d === d);
export function questions(mode, d) {
  return shuffle(
    domains.flatMap((_, i) =>
      shuffle(group(i)).slice(
        0,
        mode === "Exam"
          ? exam.allocation[i]
          : mode === "Diagnostic"
            ? 1
            : i === d
              ? 5
              : 0,
      ),
    ),
  ).map((x) => ({ ...x, options: shuffle(x.options) }));
}

export function check(x, bank) {
  const domain = (i) => Number.isInteger(i) && i >= 0 && i < domains.length;
  const mode = (m) => ["Practice", "Exam", "Diagnostic"].includes(m);
  const valid = (id, a) =>
    Number.isInteger(id) &&
    bank[id] &&
    Array.isArray(a) &&
    a.every((o) => bank[id].options.includes(o));
  if (
    x?.version !== 1 ||
    (x.track ?? "developer-foundations") !== selected.id ||
    typeof x.dark !== "boolean" ||
    !Array.isArray(x.done) ||
    !x.done.every((i) => typeof i === "string") ||
    !Number.isInteger(x.day) ||
    x.day < 1 ||
    x.day > goals.length ||
    !Array.isArray(x.history) ||
    !x.history.every(
      (h) =>
        mode(h.mode) &&
        typeof h.date === "string" &&
        Array.isArray(h.rows) &&
        h.rows.every((r) => valid(r.id, r.a) && typeof r.ok === "boolean"),
    ) ||
    !Object.values(x.plan || {}).every(domain)
  )
    throw Error();
  const s = x.session;
  if (
    s &&
    (!mode(s.mode) ||
      !Number.isFinite(s.end) ||
      !Array.isArray(s.list) ||
      !Number.isInteger(s.i) ||
      !s.list[s.i] ||
      !s.list.every(
        (q) =>
          valid(q.id, q.options) &&
          q.options.length === bank[q.id].options.length,
      ) ||
      !Object.entries(s.answers).every(([i, a]) => valid(s.list[i].id, a)))
  )
    throw Error();
  if (s) s.list = s.list.map((q) => ({ ...bank[q.id], options: q.options }));
  return x;
}
