// Builds demo/index.html: the real scoring engine + sample people, inlined into one page.
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import QRCode from "qrcode";

execSync("npx esbuild demo/entry.ts --bundle --format=iife --global-name=FQ --minify --outfile=demo/engine.js", { stdio: "inherit" });
const engine = readFileSync("demo/engine.js", "utf8");
const qrs = await Promise.all(["a7f3c9e1b2", "c41d88f0e6", "9be20a7d53", "5e1f0c3a97", "d02b6e48fa", "7c9a41e0b5"].map((t) =>
  QRCode.toString(`https://frequency.app/c/${t}`, { type: "svg", margin: 0, color: { dark: "#0b0a12", light: "#ffffff" } })));
const html = readFileSync("demo/template.html", "utf8")
  .replace("<script>/*ENGINE*/</script>", () => `<script>${engine}</script>`)
  .replace("<script>/*QRS*/</script>", () => `<script>const QRS=${JSON.stringify(qrs)};</script>`);
writeFileSync("demo/index.html", html);
console.log("demo/index.html", (html.length / 1024).toFixed(0), "KB");
