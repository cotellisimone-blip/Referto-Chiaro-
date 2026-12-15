#!/usr/bin/env node
/**
 * 15/12/2026: registra il video «Come funziona» della sezione Capisci in MP4 (1080×1350, 4:5, per telefono e social).
 * Il video è disegnato dal codice: la pagina /lettura-referti/video?registra=1 espone window.__vcSeek(ms) e qui si
 * fotografa ogni fotogramma, poi ffmpeg li unisce. Uso, con il sito avviato:
 *   node scripts/video-capisci.cjs http://localhost:3300 /percorso/uscita.mp4 [fps]
 */
/* eslint-disable @typescript-eslint/no-require-imports -- script Node CommonJS, fuori dal sito */
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");

(async () => {
  const base = process.argv[2] || "http://localhost:3300";
  const out = process.argv[3] || "video-capisci.mp4";
  const fps = Number(process.argv[4] || 30);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.goto(`${base}/lettura-referti/video?registra=1`, { waitUntil: "networkidle" });
  await p.waitForFunction(() => window.__vcSeek);
  await p.addStyleTag({ content: "nextjs-portal{display:none!important} .vc-glow{animation:none!important}" });
  const durata = await p.evaluate(() => Number(document.querySelector("[data-durata]")?.getAttribute("data-durata") || 63000));
  const ff = spawn("ffmpeg", ["-y", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "png", "-i", "-", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-preset", "medium", "-movflags", "+faststart", out], { stdio: ["pipe", "ignore", "inherit"] });
  const frames = Math.ceil((durata / 1000) * fps) + fps; // un secondo in più sull'ultima immagine
  for (let f = 0; f < frames; f++) {
    const t = Math.min(durata - 1, (f * 1000) / fps);
    await p.evaluate((t) => window.__vcSeek(t), t);
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const buf = await p.screenshot({ type: "png" });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % (fps * 5) === 0) process.stdout.write(`${Math.round(t / 1000)}s `);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  await b.close();
  console.log("\nfatto:", out);
})();
