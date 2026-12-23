import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const parts = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit"
}).formatToParts(new Date());
const part = Object.fromEntries(parts.map(x => [x.type, x.value]));
const today = `${part.year}-${part.month}-${part.day}`;
const indexPath = path.join(root, "issues/index.json");
if (!fs.existsSync(indexPath)) throw new Error("Missing issues/index.json");
const issues = JSON.parse(fs.readFileSync(indexPath, "utf8"));
if (!Array.isArray(issues)) throw new Error("issues/index.json must be an array");

const dates = issues.map(x => x.date);
if (new Set(dates).size !== dates.length) throw new Error("Duplicate issue dates found");
const issue = issues.find(x => x.date === today);
if (!issue) throw new Error(`Daily publication missing for ${today} (Asia/Shanghai). The scheduled editorial automation must publish and archive today's issue.`);

for (const key of ["htmlPath", "markdownPath"]) {
  if (!issue[key]) throw new Error(`Today's issue is missing ${key}`);
  const file = path.join(root, issue[key]);
  if (!fs.existsSync(file)) throw new Error(`Today's issue file is missing: ${issue[key]}`);
  if (fs.statSync(file).size < 500) throw new Error(`Today's issue file looks incomplete: ${issue[key]}`);
}
if (dates[0] !== today) throw new Error("Today's issue must be the first (newest) entry in issues/index.json");
console.log(`Daily publication check passed: ${today} (Asia/Shanghai), HTML and Markdown archives exist.`);
