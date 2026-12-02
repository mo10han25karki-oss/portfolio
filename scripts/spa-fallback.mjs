// GitHub Pages has no SPA rewrites. This script runs after `vite build`:
// 1. Copies index.html to 404.html, so any unknown deep link still loads the app.
// 2. Writes projects/<slug>/index.html for each project, with its own <title>
//    and description, so case-study URLs return 200 and are indexable.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"

const html = readFileSync("dist/index.html", "utf8")
copyFileSync("dist/index.html", "dist/404.html")

const source = readFileSync("src/data/projects.ts", "utf8")
const pattern = /slug: "([^"]+)",\s*title: "([^"]+)",[\s\S]*?summary:\s*"([^"]+)"/g
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

let count = 0
for (const [, slug, title, summary] of source.matchAll(pattern)) {
  const page = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(title)} · Mohan Karki</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escape(summary)}$2`)
    .replace(/(<link rel="canonical" href="[^"]*)(")/, `$1projects/${slug}$2`)
    .replace(/(<meta property="og:url" content="[^"]*)(")/, `$1projects/${slug}$2`)
  mkdirSync(`dist/projects/${slug}`, { recursive: true })
  writeFileSync(`dist/projects/${slug}/index.html`, page)
  count++
}
if (count === 0) throw new Error("spa-fallback: no projects found in src/data/projects.ts")
console.log(`spa-fallback: wrote 404.html and ${count} project pages`)
