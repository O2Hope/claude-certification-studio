import React, { useState, lazy, Suspense } from "react";
import { Tabs, TabsList, TabsTab, TabsPanel } from "@ui-sdk/react/tabs";
import { Play } from "lucide-react";
import { selected } from "./tracks/index.js";
const { labs, hints } = selected;
const CodeEditor = lazy(() => import("./CodeEditor.jsx"));
const sandbox = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:"><script>
onmessage=e=>{
const w=new Worker(URL.createObjectURL(new Blob([e.data],{type:'text/javascript'})))
w.onmessage=m=>{parent.postMessage(m.data,'*');w.terminate()}
w.onerror=m=>{parent.postMessage({error:m.message},'*');w.terminate()}
}
</script>`;
function execute(code, tests) {
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.sandbox = "allow-scripts";
    frame.hidden = true;
    const finish = (result) => {
      clearTimeout(timer);
      removeEventListener("message", receive);
      frame.remove();
      resolve(result);
    };
    const receive = (e) => {
      if (e.source === frame.contentWindow) finish(e.data);
    };
    addEventListener("message", receive);
    const timer = setTimeout(
      () =>
        finish({ error: "Time limit exceeded. Check for an infinite loop." }),
      3000,
    );
    frame.onload = () =>
      frame.contentWindow.postMessage(
        code +
          "\n;postMessage({values:" +
          JSON.stringify(tests.map((t) => t[0])) +
          ".map(input=>solve(input))})",
        "*",
      );
    frame.srcdoc = sandbox;
    document.body.append(frame);
  });
}
function canonical(value) {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(
          Object.keys(v)
            .sort()
            .map((k) => [k, v[k]]),
        )
      : v,
  );
}
function Editor({ d, ts, save, done }) {
  let [title, task, arg, type, answer, tests] = labs[d],
    start =
      (ts ? "" : "/** @param {" + type + "} " + arg + " */\n") +
      "function solve(" +
      arg +
      (ts ? ": " + type : "") +
      ") {\n  return ",
    end = "\n}",
    key =
      (selected.id === "developer-foundations" ? "" : selected.id + ":") +
      "draft" +
      d +
      ts;
  const [code, set] = useState(
      () => localStorage.getItem(key) ?? start + "undefined" + end,
    ),
    [report, show] = useState("");
  function edit(s) {
    set(s);
    show("");
    try {
      localStorage.setItem(key, s);
    } catch {}
  }
  async function run() {
    show("Running…");
    try {
      const js = ts
        ? (await import("sucrase")).transform(code, {
            transforms: ["typescript"],
          }).code
        : code;
      const result = await execute(js, tests);
      if (!Array.isArray(result?.values))
        throw Error(result?.error || "Invalid result");
      const lines = tests.map(([input, expected], i) =>
        canonical(expected) === canonical(result.values[i])
          ? "✓ Passed"
          : "× Expected " +
            JSON.stringify(expected) +
            " but received " +
            String(JSON.stringify(result.values[i])),
      );
      if (lines.every((l) => l.startsWith("✓"))) save();
      show(lines.join("\n"));
    } catch (e) {
      show(e.message);
    }
  }
  return (
    <>
      <p>{task}</p>
      <Suspense fallback={<p role="status">Loading code editor…</p>}>
        <CodeEditor code={code} onChange={edit} ts={ts} />
      </Suspense>
      <div className="flex">
        <button
          className="primary"
          disabled={report === "Running…"}
          onClick={run}
        >
          <Play size={16} />
          Run tests
        </button>
        <button onClick={() => edit(start + "undefined" + end)}>
          Reset code
        </button>
        {done && "✓ Solved"}
      </div>
      <pre role="status">{report}</pre>
      <details>
        <summary>Hint</summary>
        {hints[d]}
      </details>
      <details>
        <summary>Test cases</summary>
        {tests.map(([a, b], i) => (
          <pre key={i}>
            {JSON.stringify(a)} → {JSON.stringify(b)}
          </pre>
        ))}
      </details>
      <details>
        <summary>Solution</summary>
        <pre>{start + answer + end}</pre>
      </details>
    </>
  );
}
export default function Lab(props) {
  return (
    <section>
      <h2>{labs[props.d][0]}</h2>
      <p>
        Simulated Claude data · Tests run locally. Editor warnings don’t block
        tests.
      </p>
      <Tabs defaultValue="JavaScript">
        <TabsList aria-label="Language">
          {["JavaScript", "TypeScript"].map((l) => (
            <TabsTab key={l} value={l}>
              {l}
            </TabsTab>
          ))}
        </TabsList>
        {["JavaScript", "TypeScript"].map((l) => (
          <TabsPanel key={l} value={l}>
            <Editor {...props} ts={l === "TypeScript"} />
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
