/**
 * Builds demo/out-single/index.html: the whole static demo in one file that opens by double-click.
 * Run after `npm run demo:build`; it reuses that build's compiled CSS and fonts.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const demo = path.join(root, "demo");
const chunks = path.join(demo, "out/_next/static/chunks");

const css = readdirSync(chunks)
  .filter((f) => f.endsWith(".css"))
  .map((f) => readFileSync(path.join(chunks, f), "utf8"))
  .join("\n")
  .replace(/url\((["']?)([^)"']+\.woff2)[^)"']*\1\)/g, (_, _q, url) =>
    `url(data:font/woff2;base64,${readFileSync(path.join(demo, "out/_next/static/media", path.basename(url))).toString("base64")})`);

const { outputFiles } = await build({
  entryPoints: [path.join(demo, "single/entry.tsx")],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  target: "es2020",
  charset: "utf8",
  jsx: "automatic",
  tsconfig: path.join(demo, "tsconfig.json"),
  plugins: [{
    // Next gives image imports as { src }; do the same with the image inlined.
    name: "next-image-import",
    setup: (b) => b.onLoad({ filter: /\.webp$/ }, ({ path: file }) => ({
      contents: `export default { src: "data:image/webp;base64,${readFileSync(file).toString("base64")}" }`,
    })),
  }],
  define: { "process.env.NODE_ENV": '"production"' },
  alias: { "next/link": path.join(demo, "single/next-link.tsx"), "next/navigation": path.join(demo, "single/next-navigation.ts") },
});
const js = outputFiles[0].text.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");

const exported = readFileSync(path.join(demo, "out/index.html"), "utf8");
const htmlClass = /<html[^>]*class="([^"]*)"/.exec(exported)?.[1] ?? "";
const inlineTheme = /<script>(try\{if\(localStorage[^<]*)<\/script>/.exec(exported)?.[1];
if (!inlineTheme) throw new Error("theme script not found");
const icon = readFileSync(path.join(demo, "app/favicon.ico")).toString("base64");

const html = `<!DOCTYPE html>
<html lang="vi" class="${htmlClass}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#5643e0">
<title>English Roadmap Tutor</title>
<link rel="icon" href="data:image/x-icon;base64,${icon}">
<style>${css}</style>
</head>
<body class="text-slate-900">
<script>${inlineTheme}</script>
<div id="root" class="flex min-h-screen flex-col"></div>
<script>${js}</script>
</body>
</html>
`;
const out = path.join(demo, "out-single");
mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "index.html"), html);
console.log(`demo/out-single/index.html ${(html.length / 1e6).toFixed(2)} MB`);
