import { Switch } from "@ui-sdk/react/switch";
import { selected, tracks, storageKey } from "./tracks/index.js";
import { check, group, questions } from "./practice.js";
const {
  domains,
  weights,
  lessons,
  bank,
  labs,
  course,
  modules,
  goals,
  exam,
  examDay,
  reviewAfter,
} = selected;
const examSize = exam.allocation.reduce((a, b) => a + b, 0);
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  Map,
  BookOpen,
  Layers,
  SquareTerminal,
  ClipboardCheck,
  ChartNoAxesColumn,
  Settings,
  Sun,
  Moon,
  ChevronRight,
  ArrowRight,
  Clock3,
  CalendarDays,
  Target,
  Check,
  Menu,
  X,
  ExternalLink,
  GraduationCap,
  NotebookPen,
  FileQuestion,
  Download,
  Upload,
  Mountain,
  ChevronLeft,
} from "lucide-react";
import Lab from "./Lab";
import "@fontsource-variable/dm-sans";
import "@fontsource/newsreader/500.css";
import "./style.css";
const nav = [
  "Dashboard",
  "Study plan",
  "Lessons",
  "Flashcards",
  "Playground",
  "Practice",
  "Mock exam",
  "Progress",
  "Settings",
];
const icons = [
  LayoutDashboard,
  Map,
  BookOpen,
  Layers,
  SquareTerminal,
  NotebookPen,
  ClipboardCheck,
  ChartNoAxesColumn,
  Settings,
];
const key = storageKey(selected),
  empty = { version: 1, history: [], done: [], dark: false, day: 1 };

function load() {
  try {
    return JSON.parse(localStorage.getItem(key)) || empty;
  } catch {
    return empty;
  }
}
const right = (q, a = []) =>
  a.length === q.correct.length && q.correct.every((x) => a.includes(x));
const percent = (a, b) => (b ? Math.round((100 * a) / b) + "%" : "—");
const fmt = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
function Quiz({ session: s, save, finish }) {
  const [now, tick] = useState(Date.now),
    exam = s.mode === "Exam",
    q = s.list[s.i],
    a = s.answers[s.i] || [],
    time = Math.max(0, Math.ceil((s.end - now) / 1000));
  useEffect(() => {
    if (exam) {
      let interval = setInterval(() => tick(Date.now()), 500);
      return () => clearInterval(interval);
    }
  }, [exam]);
  useEffect(() => {
    if (exam && !time) finish();
  }, [time]);
  const next = (i) => save({ ...s, i, checked: false });
  return (
    <section>
      <div className="flex">
        <b>
          {s.mode} · {s.i + 1} of {s.list.length}
        </b>
        {exam && (
          <b className="end">
            <Clock3 />
            {fmt(time)}
          </b>
        )}
      </div>
      <progress value={s.i + 1} max={s.list.length} />
      <h2>{q.q}</h2>
      <p>
        Select {q.correct.length}{" "}
        {q.correct.length === 1 ? "answer" : "answers"}
      </p>
      {q.options.map((o, i) => (
        <button
          key={o}
          aria-pressed={a.includes(o)}
          className={
            "choice " +
            (s.checked && q.correct.includes(o)
              ? "correct"
              : a.includes(o)
                ? "selected"
                : "")
          }
          disabled={s.checked}
          onClick={() =>
            save({
              ...s,
              answers: {
                ...s.answers,
                [s.i]: a.includes(o)
                  ? a.filter((x) => x !== o)
                  : q.correct.length === 1
                    ? [o]
                    : a.length < q.correct.length
                      ? [...a, o]
                      : a,
              },
            })
          }
        >
          {"ABCD"[i]}. {o}
        </button>
      ))}
      {s.checked && (
        <p role="status">
          <b>{right(q, a) ? "Correct. " : "Review this answer. "}</b>
          {q.why}
        </p>
      )}
      <div className="flex">
        {exam && s.i > 0 && (
          <button onClick={() => next(s.i - 1)}>Previous</button>
        )}
        {!exam && !s.checked ? (
          <button
            className="primary"
            disabled={a.length !== q.correct.length}
            onClick={() => save({ ...s, checked: true })}
          >
            Check answer
          </button>
        ) : (
          <button
            className="primary"
            onClick={() =>
              s.i < s.list.length - 1
                ? next(s.i + 1)
                : (!exam ||
                    confirm(
                      "Submit your exam? Unanswered questions count as incorrect.",
                    )) &&
                  finish()
            }
          >
            {s.i < s.list.length - 1
              ? "Next question"
              : "Submit " + s.mode.toLowerCase()}
          </button>
        )}
      </div>
      {exam && (
        <details>
          <summary>
            Question navigator ·{" "}
            {
              s.list.filter((x, i) => s.answers[i]?.length === x.correct.length)
                .length
            }{" "}
            answered
          </summary>
          {s.list.map((x, i) => (
            <button key={i} onClick={() => next(i)}>
              {i + 1}
              {s.answers[i]?.length === x.correct.length ? " ✓" : ""}
            </button>
          ))}
        </details>
      )}
    </section>
  );
}
function Row({ icon: I, title, sub, click, n = 0, done = false }) {
  return (
    <button className="row" onClick={click}>
      <span className={"tile t" + n}>{done ? <Check /> : <I />}</span>
      <span>
        {title}
        <small>{sub}</small>
      </span>
      <ChevronRight className="end" size={17} />
    </button>
  );
}
function Cards({ d, mark }) {
  let deck = group(d);
  let [i, set] = useState(0),
    [flip, toggle] = useState(false);
  let card = deck[i];
  return (
    <section>
      <b>
        Card {i + 1} of {deck.length}
      </b>
      <button className="card" onClick={() => toggle(!flip)}>
        <h2>{flip ? card.correct.join(" · ") : card.q}</h2>
        {flip && <p>{card.why}</p>}
        <small>Click to flip</small>
      </button>
      <div className="flex">
        <button
          disabled={!i}
          onClick={() => {
            set(i - 1);
            toggle(false);
          }}
        >
          Previous
        </button>
        <button
          className="primary end"
          disabled={!flip}
          onClick={() => {
            if (i === deck.length - 1) mark();
            set((i + 1) % deck.length);
            toggle(false);
          }}
        >
          {i === deck.length - 1 ? "Finish deck" : "Next card"}
        </button>
      </div>
    </section>
  );
}
function App() {
  const [p, set] = useState(load),
    [page, open] = useState(p.session ? "Session" : "Dashboard"),
    [d, topic] = useState(0),
    [menu, toggle] = useState(false),
    [error, warn] = useState(""),
    [result, review] = useState(0);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(p));
    } catch {
      warn("Saving failed. Export a backup from Settings.");
    }
    document.body.className = p.dark ? "dark" : "";
  }, [p]);
  const update = (x) => set((old) => ({ ...old, ...x }));
  const go = (name, index = d) => {
    open(name);
    topic(index);
    toggle(false);
    scrollTo(0, 0);
  };
  let all = p.history.flatMap((h) => h.rows),
    stats = domains.map((name, i) => {
      let rows = all.filter((x) => bank[x.id].d === i);
      return {
        i,
        name,
        count: rows.length,
        score: rows.filter((x) => x.ok).length,
      };
    });
  let ordered = [...stats].sort(
    (a, b) =>
      (b.count ? 1 - b.score / b.count : 0.5) * weights[b.i] -
      (a.count ? 1 - a.score / a.count : 0.5) * weights[a.i],
  );
  let tested = p.history.some((h) => h.mode === "Diagnostic"),
    day = p.day,
    focus = ordered[0].i;
  const has = (x) => p.done.includes(x),
    mark = (x) => {
      set((old) =>
        old.done.includes(x) ? old : { ...old, done: [...old.done, x] },
      );
    };
  function start(mode, index = d) {
    if (p.session) {
      go("Session");
      return;
    }
    update({
      session: {
        mode,
        list: questions(mode, index),
        i: 0,
        answers: {},
        end: Date.now() + exam.minutes * 60000,
      },
    });
    go("Session");
  }
  function finish() {
    let s = p.session;
    const rows = s.list.map((q, i) => ({
      id: q.id,
      a: s.answers[i] || [],
      ok: right(q, s.answers[i]),
    }));
    update({
      session: null,
      history: [
        { mode: s.mode, date: new Date().toLocaleDateString(), rows },
        ...p.history,
      ],
    });
    review(0);
    go("Results");
  }
  useEffect(() => {
    if (p.session?.mode !== "Exam" || page === "Session") return;
    let timer = setTimeout(finish, Math.max(0, p.session.end - Date.now()));
    return () => clearTimeout(timer);
  }, [p, page]);
  let route = (n) =>
    n === 1
      ? "Diagnostic assessment"
      : n === examDay
        ? "Full mock exam"
        : n === examDay + 1
          ? "Review exam results"
          : n > examDay + 1
            ? "Final review"
            : domains[dayTopic(n)];
  function dayTopic(n) {
    return (
      p.plan?.[n] ??
      (n === 1 || n > reviewAfter ? focus : ordered[(n - 2) % domains.length].i)
    );
  }
  let f = dayTopic(day),
    mod = modules.find((m) => day >= m[2] && day <= m[3]);
  useEffect(() => {
    if (tested && p.plan?.[day] === undefined)
      update({ plan: { ...p.plan, [day]: f } });
  }, [day, tested]);
  let tasks = [
    [BookOpen, lessons[f][0], "Interactive lesson", "Lessons", "lesson" + f],
    [SquareTerminal, labs[f][0], "Coding challenge", "Playground", "lab" + f],
    [Layers, "Review flashcards", domains[f], "Flashcards", "deck" + f],
    [NotebookPen, "Daily quiz", domains[f], "Practice", "quiz" + day],
  ];
  if (day === 1)
    tasks.unshift([
      Target,
      "Diagnostic assessment",
      domains.length + " questions",
      "Diagnostic",
      "test",
    ]);
  if (day === examDay)
    tasks = [
      [
        ClipboardCheck,
        "Full mock exam",
        examSize + " questions · " + exam.minutes + " min",
        "Mock exam",
        "exam",
      ],
    ];
  if (day > examDay)
    tasks.unshift([
      ChartNoAxesColumn,
      "Review your answers",
      "Look back at missed questions",
      "Progress",
      "review",
    ]);
  const completed = (t) =>
    t[4] === "test"
      ? tested
      : t[4] === "exam"
        ? p.history.some((h) => h.mode === "Exam")
        : has(t[4]);
  const act = (t) =>
    t[3] === "Diagnostic" ? start("Diagnostic") : go(t[3], f);
  const next = tasks.find((t) => !completed(t)),
    total = all.length,
    correct = all.filter((x) => x.ok).length;
  let daily = (
    <section>
      <div className="flex">
        <h2>Today’s session</h2>
        <span className="end muted">
          {tasks.filter(completed).length} of {tasks.length} complete
        </span>
      </div>
      {mod && (
        <a
          className="row"
          href={course + "/" + mod[1]}
          target="_blank"
          rel="noreferrer"
        >
          <span className="tile t1">
            <GraduationCap />
          </span>
          <span>
            {mod[0]}
            <small>
              Official course · Day {day - mod[2] + 1} of {mod[3] - mod[2] + 1}
            </small>
          </span>
          <ExternalLink className="end" />
        </a>
      )}
      {tasks.map((t, i) => (
        <Row
          key={i}
          icon={t[0]}
          title={t[1]}
          sub={t[2]}
          done={completed(t)}
          n={i % 4}
          click={() => act(t)}
        />
      ))}
      <button
        className="link"
        onClick={() => {
          mark("day" + day);
          update({ day: Math.min(day + 1, goals.length) });
          go(day === goals.length ? "Progress" : "Dashboard");
        }}
      >
        {has("day" + day) ? "Continue" : "Mark day complete"} <ArrowRight />
      </button>
    </section>
  );
  let breakdown = (
    <section>
      <div className="flex">
        <h2>Domain accuracy</h2>
        {page === "Dashboard" && (
          <button className="link end" onClick={() => go("Progress")}>
            View all <ArrowRight />
          </button>
        )}
      </div>
      {stats.slice(0, page === "Dashboard" ? 5 : domains.length).map((s) => (
        <button className="stat" key={s.i} onClick={() => go("Practice", s.i)}>
          <span className="flex">
            {s.name}
            <b className="end">{percent(s.score, s.count)}</b>
          </span>
          <progress value={s.score} max={s.count || 1} />
        </button>
      ))}
      {!total && <small>Take the diagnostic to see your strengths.</small>}
    </section>
  );
  let h = p.history[result],
    s = p.session;
  const titles = {
    Dashboard: "Study dashboard",
    Session: s?.mode,
    Results: h?.mode + " results",
  };
  const heading = titles[page] || page;
  let content;
  if (page === "Dashboard")
    content = (
      <>
        <div className="hero">
          <div className="tag">
            <Mountain />
            Day {day} of {goals.length}
          </div>
          <h1>
            {!tested
              ? "Your journey starts here"
              : day === examDay
                ? "Ready for rehearsal?"
                : "Welcome back"}
          </h1>
          <p>
            {!tested
              ? "Take a quick diagnostic to personalize your study plan across all exam domains."
              : day === 1
                ? "Your recommended topic is " + domains[f] + "."
                : goals[day - 1]}
          </p>
          <button
            className="primary"
            onClick={() =>
              s ? go("Session") : next ? act(next) : go("Study plan")
            }
          >
            {s
              ? "Resume " + s.mode.toLowerCase()
              : !tested
                ? "Start diagnostic"
                : next
                  ? "Continue studying"
                  : "View study plan"}
            <ArrowRight />
          </button>
        </div>
        <div className="grid">
          {daily}
          {breakdown}
        </div>
      </>
    );
  if (page === "Study plan")
    content = (
      <>
        <section>
          <h2>Your {goals.length}-day path</h2>
          <p>
            Allow about an hour each day. Reserve {exam.minutes} minutes for the
            exam. Topics adapt to your results. Select a day to make it your
            current session.
          </p>
          {Array.from({ length: goals.length }, (_, i) => (
            <Row
              key={i}
              n={i + 1 === day ? 0 : 1}
              icon={CalendarDays}
              title={"Day " + (i + 1) + " · " + goals[i]}
              sub={(i + 1 === day ? "Current session · " : "") + route(i + 1)}
              done={has("day" + (i + 1))}
              click={() => {
                update({
                  day: i + 1,
                  plan: { ...p.plan, [i + 1]: dayTopic(i + 1) },
                });
                go("Dashboard");
              }}
            />
          ))}
        </section>
      </>
    );
  if (["Lessons", "Playground", "Practice", "Flashcards"].includes(page)) {
    let lesson = lessons[d];
    content = (
      <>
        <select
          aria-label="Domain"
          value={d}
          onChange={(e) => topic(+e.target.value)}
        >
          {domains.map((x, i) => (
            <option key={i} value={i}>
              {x}
            </option>
          ))}
        </select>
        {page === "Lessons" ? (
          <section>
            <h2>{lesson[0]}</h2>
            <p>{lesson[1]}</p>
            <p>{lesson[2]}</p>
            <details>
              <summary>Think it through</summary>
              <p>{lesson[3]}</p>
            </details>
            {group(d).map((q) => (
              <details key={q.id}>
                <summary>{q.q}</summary>
                <p>
                  {q.correct.join(" · ")}. {q.why}
                </p>
              </details>
            ))}
            <button
              className="primary"
              onClick={() => {
                mark("lesson" + d);
                go("Playground");
              }}
            >
              Finish lesson and practice <ArrowRight />
            </button>
          </section>
        ) : page === "Playground" ? (
          <Lab
            key={d}
            d={d}
            done={has("lab" + d)}
            save={() => mark("lab" + d)}
          />
        ) : page === "Flashcards" ? (
          <Cards
            key={d}
            d={d}
            mark={() => {
              mark("deck" + d);
              go("Practice");
            }}
          />
        ) : (
          <section>
            <h2>Daily quiz</h2>
            <p>
              {Math.min(group(d).length, 5)} questions on {domains[d]}. Get
              feedback after every answer.
            </p>
            <button className="primary" onClick={() => start("Practice")}>
              {s ? "Resume " + s.mode : "Start quiz"}
            </button>
          </section>
        )}
      </>
    );
  }
  if (page === "Mock exam")
    content = (
      <section>
        <h2>{selected.title}</h2>
        <p>
          {examSize} questions · {exam.minutes} minutes · {domains.length}{" "}
          domains
        </p>
        <p>
          Select the requested number of answers. You can revisit questions
          before submitting. The timer continues if you leave. Results include
          explanations and raw accuracy.
        </p>
        <p>
          Independent study simulation. The {bank.length} original questions
          overlap with daily practice and repeat attempts. Accuracy does not
          predict an official scaled score.
        </p>
        <button className="primary" onClick={() => start("Exam")}>
          {s ? "Resume " + s.mode : "Start timed exam"}
        </button>
      </section>
    );
  if (page === "Session" && s)
    content = (
      <Quiz
        session={s}
        save={(session) => update({ session })}
        finish={() => {
          if (s.mode === "Practice") mark("quiz" + day);
          finish();
        }}
      />
    );
  if (page === "Results" && h)
    content = (
      <section>
        <h2>
          {h.rows.filter((r) => r.ok).length} of {h.rows.length} correct
        </h2>
        <p>Suggested next topic · {domains[focus]}</p>
        <button className="primary" onClick={() => go("Lessons", focus)}>
          Study this topic <ArrowRight />
        </button>
        {h.rows.map((r) => (
          <details key={r.id}>
            <summary>
              {r.ok ? "✓" : "×"} {bank[r.id].q}
            </summary>
            <p>Your answer · {r.a.join(", ") || "Skipped"}</p>
            <b>{bank[r.id].correct.join(", ")}</b>
            <p>{bank[r.id].why}</p>
          </details>
        ))}
      </section>
    );
  if (page === "Progress")
    content = (
      <div className="grid">
        {breakdown}
        <section>
          <h2>Study history</h2>
          <p>
            {total} answers · {percent(correct, total)} accuracy
          </p>
          {!total && (
            <button className="primary" onClick={() => start("Diagnostic")}>
              Start diagnostic
            </button>
          )}
          {p.history.map((h, i) => (
            <Row
              key={i}
              icon={ClipboardCheck}
              title={
                h.mode +
                " · " +
                percent(h.rows.filter((x) => x.ok).length, h.rows.length)
              }
              sub={h.date}
              click={() => {
                mark("review");
                review(i);
                go("Results");
              }}
            />
          ))}
        </section>
      </div>
    );
  function backup() {
    let a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ ...p, track: selected.id })], {
        type: "application/json",
      }),
    );
    a.download = selected.id + "-backup.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function restore(e) {
    try {
      let x = check(JSON.parse(await e.target.files[0].text()), bank);
      if (confirm("Replace current progress with this backup?")) {
        set(x);
        warn("");
        go("Dashboard");
      }
    } catch {
      warn("Invalid backup. Your current progress is unchanged.");
    }
    e.target.value = "";
  }
  if (page === "Certifications")
    content = (
      <section>
        <h2>Claude certifications</h2>
        <p>
          Independent practice materials. This community project is not
          affiliated with Anthropic and does not issue credentials.
        </p>
        {tracks.map((t) =>
          t.available ? (
            <a className="row" key={t.id} href={"?track=" + t.id}>
              <span className="tile">
                <GraduationCap />
              </span>
              <span>
                Claude Certified {t.title}
                <small>
                  {t.id === selected.id ? "Current track" : "Start studying"}
                </small>
              </span>
              <ChevronRight className="end" />
            </a>
          ) : (
            <div className="row" key={t.id}>
              <span className="tile t1">
                <BookOpen />
              </span>
              <span>
                Claude Certified {t.title}
                <small>Coming soon</small>
              </span>
            </div>
          ),
        )}
        <a
          className="link"
          href="https://github.com/O2Hope/claude-certification-studio"
        >
          Contribute on GitHub <ExternalLink />
        </a>
      </section>
    );
  if (page === "Settings")
    content = (
      <section>
        <h2>Local progress</h2>
        <p>
          Study history, the roadmap and active quizzes are saved in this
          browser. Export before clearing browser data or moving devices. Editor
          drafts stay on this device.
        </p>
        <div className="flex">
          <button className="primary" onClick={backup}>
            <Download />
            Export backup
          </button>
          <button onClick={() => document.querySelector("#import").click()}>
            <Upload />
            Import backup
          </button>
          <input
            id="import"
            hidden
            type="file"
            accept=".json"
            onChange={restore}
          />
        </div>
        <p>
          Independent study companion. Your official course progress stays on
          Skilljar.
        </p>
      </section>
    );
  return (
    <>
      {menu && (
        <button
          className="shade"
          aria-label="Close menu"
          onClick={() => toggle(false)}
        />
      )}
      <aside className={menu ? "show" : ""}>
        <button className="brand" onClick={() => go("Dashboard")}>
          <svg viewBox="0 0 40 40">
            {Array.from({ length: 13 }, (_, i) => (
              <path
                key={i}
                transform={"rotate(" + (i * 360) / 13 + " 20 20)"}
                d="M18 19L17 2L21 1L22 20Z"
              />
            ))}
          </svg>
          Claude Studio
        </button>
        {nav.map((name, i) => {
          let I = icons[i];
          return (
            <React.Fragment key={name}>
              {i === 2 && <small>Learning</small>}
              {i === 5 && <small>Assessment</small>}
              {i === 8 && (
                <div className="bottom">
                  <a href={course} target="_blank" rel="noreferrer">
                    <GraduationCap />
                    Official course
                    <ExternalLink className="end" size={14} />
                  </a>
                </div>
              )}
              <button
                className={page === name ? "active" : ""}
                onClick={() => go(name)}
              >
                <I />
                {name}
              </button>
            </React.Fragment>
          );
        })}
      </aside>
      <main>
        <header>
          <button
            className="mobile"
            aria-label="Menu"
            onClick={() => toggle(true)}
          >
            <Menu />
          </button>
          <button className="track" onClick={() => go("Certifications")}>
            <GraduationCap /> <span>Certifications</span>
            <ChevronRight size={15} />
            {selected.title}
          </button>
          <Switch
            className="end theme"
            checked={p.dark}
            aria-label="Dark mode"
            onCheckedChange={(dark) => update({ dark })}
          >
            {p.dark ? <Sun /> : <Moon />}
          </Switch>
        </header>
        <article>
          <div className="flex heading">
            <h1>{heading}</h1>
            <span className="end muted">
              <CalendarDays />
              {new Date().toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
          {error && <p role="alert">{error}</p>}
          {s && page !== "Session" && (
            <button className="link" onClick={() => go("Session")}>
              Resume {s.mode}
              <ArrowRight />
            </button>
          )}
          {content}
          <footer>
            Independent study project · Unaffiliated with Anthropic{" "}
            <a href="https://github.com/O2Hope/claude-certification-studio">
              GitHub <ExternalLink />
            </a>
          </footer>
        </article>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
