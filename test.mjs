import { chromium } from "playwright";
import assert from "node:assert/strict";
import { questions } from "./practice.js";
import { selected } from "./tracks/index.js";
const { bank } = selected;
assert.equal(new Set(questions("Exam").map((q) => q.id)).size, 53);
const browser = await chromium.launch(
  process.platform === "win32" ? { channel: "msedge" } : {},
);
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 900 },
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  await page.goto(process.env.TEST_URL || "http://localhost:5176");
  const click = (name) => page.getByText(name, { exact: true }).first().click();
  await page.waitForSelector(".hero");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(450);
  await page.screenshot({ path: "check.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "mobile.local", type: "png" });
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.getByRole("switch").click();
  await page.waitForSelector("body.dark");
  await page.getByRole("switch").click();
  await page.locator(".track").click();
  assert.equal(await page.getByText("Coming soon").count(), 4);
  await click("Playground");
  const lines = page.locator(".editor-area:visible .view-lines");
  for (const language of ["JavaScript", "TypeScript"]) {
    await page.getByRole("tab", { name: language }).click();
    await lines.click();
    for (const key of [
      "Control+End",
      "ArrowUp",
      "End",
      "Control+Shift+ArrowLeft",
    ])
      await page.keyboard.press(key);
    await page.keyboard.type("blocks.filt", { delay: 60 });
    await page.keyboard.press("Control+Space");
    await page
      .locator(".suggest-widget:visible .label-name")
      .filter({ hasText: "filter" })
      .first()
      .waitFor();
    await page.keyboard.press("Tab");
    await lines.filter({ hasText: "blocks.filter" }).waitFor();
    await page.keyboard.insertText(
      '(b => b.type === "tool_use").map(b => b.id)',
    );
  }
  await page.reload();
  await click("Playground");
  await lines.filter({ hasText: "blocks.filter" }).waitFor();
  await page.getByRole("tab", { name: "TypeScript" }).click();
  await lines.filter({ hasText: "blocks.filter" }).waitFor();
  await page.locator("button:visible").filter({ hasText: "Run tests" }).click();

  await page.getByText("✓ Solved").first().waitFor();
  await click("Dashboard");
  await click("Start diagnostic");
  for (let i = 0; i < 8; i++) {
    const current = await page.locator("h2").innerText();
    for (const ans of bank.find((x) => x.q === current).correct)
      await page.locator(".choice").filter({ hasText: ans }).first().click();
    await click("Check answer");
    await click(i === 7 ? "Submit diagnostic" : "Next question");
  }
  await click("8 of 8 correct");
  await click("Mock exam");
  await click("Start timed exam");
  await page.reload();
  await page.waitForSelector(".choice");
  await page.evaluate(() => {
    let s = JSON.parse(localStorage.getItem("studio-v1"));
    s.session.end = Date.now() - 1;
    localStorage.setItem("studio-v1", JSON.stringify(s));
  });
  await page.reload();
  await click("0 of 53 correct");
  await click("Settings");
  let dl = page.waitForEvent("download");
  await click("Export backup");
  const file = await (await dl).path();
  page.on("dialog", (x) => x.accept());
  await page.locator("#import").setInputFiles(file);
  await page.waitForSelector(".hero");
  assert.deepEqual(errors, []);
  console.log("passed");
} finally {
  await browser.close();
}
