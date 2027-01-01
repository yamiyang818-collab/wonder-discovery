import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const parts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
}).formatToParts(new Date());
const part = Object.fromEntries(parts.map(x => [x.type, x.value]));
const today = `${part.year}-${part.month}-${part.day}`;
const read = p => fs.readFileSync(path.join(root,p),"utf8");
function verifyIndex(file) {
  const entries = JSON.parse(read(file));
  if (!Array.isArray(entries)) throw new Error(file + " must be an array");
  const dates = entries.map(x => x.date);
  if (new Set(dates).size !== dates.length) throw new Error("Duplicate dates: " + file);
  if (dates.some((date,i) => i && dates[i-1] <= date)) throw new Error("Dates out of order: " + file);
  if (dates[0] !== today) throw new Error(`Daily publication missing or stale: ${file}, ${today} (Asia/Shanghai)`);
  return entries[0];
}
function verifyFile(actual,expected) {
  if (actual !== expected) throw new Error("Unexpected path: " + actual);
  const content = read(expected);
  if (Buffer.byteLength(content) < 500 || !content.includes(today)) throw new Error("Incomplete or mismatched date: " + expected);
  return content;
}
const issue = verifyIndex("issues/index.json");
const english = verifyIndex("english/index.json");
verifyFile(issue.htmlPath,`issues/${today}.html`);
verifyFile(issue.markdownPath,`issues/${today}.md`);
verifyFile(english.htmlPath,`english/${today}.html`);
const home = read("index.html");
const archive = read("english/index.html");
const latest = home.match(/<article[^>]*\bid="latest-issue"[^>]*>[\s\S]*?<\/article>/);
if (!latest?.[0].includes('href="'+issue.htmlPath+'"')) throw new Error("Homepage latest issue is stale");
if (!home.includes('href="'+english.htmlPath+'"') || !archive.includes('href="'+today+'.html"')) throw new Error("English daily entry missing");
const search = JSON.parse(read("data/search-index.json"));
for (const p of [issue.htmlPath,english.htmlPath]) if(search.filter(x=>x.path===p).length!==1) throw new Error("Missing or duplicate search entry: "+p);
console.log(`Daily publication check passed: ${today} (Asia/Shanghai); journal #${issue.issue}, HTML and Markdown, English lesson, homepage/archive and search.`);
