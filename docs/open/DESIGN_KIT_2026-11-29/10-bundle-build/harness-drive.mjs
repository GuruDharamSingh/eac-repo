import fs from "node:fs";
const jobs = JSON.parse(fs.readFileSync("/h/jobs.json", "utf8"));
const list = await (await fetch("http://127.0.0.1:9222/json/list")).json();
const t = list.find((x) => x.type === "page");
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pend = new Map();
ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await send("Page.enable"); await send("Runtime.enable");
const out = [];
for (const j of jobs) {
  await send("Emulation.setDeviceMetricsOverride", { width: j.w, height: j.h, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: "file:///h/pages/" + j.file });
  await sleep(1400);
  const ev = await send("Runtime.evaluate", { returnByValue: true, expression: `(() => { const b = document.body; return { errs: window.__errs || ['no hook'], text: (b.innerText||'').length, els: b.querySelectorAll('*').length, h: document.documentElement.scrollHeight }; })()` });
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync("/h/shots/" + j.file.replace(".html", ".png"), Buffer.from(shot.result.data, "base64"));
  out.push({ file: j.file, ...(ev.result?.result?.value || { err: JSON.stringify(ev).slice(0, 200) }) });
}
fs.writeFileSync("/h/results.json", JSON.stringify(out, null, 1));
console.log("done", out.length);
process.exit(0);
