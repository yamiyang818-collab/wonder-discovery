import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const errors = [];
const warnings = [];
const read = (p) => {
  const full = path.join(root, p);
  if (!fs.existsSync(full)) throw new Error(`Missing required file: ${p}`);
  return fs.readFileSync(full, "utf8");
};
const json = (p) => {
  try { return JSON.parse(read(p)); }
  catch (e) { errors.push(`${p}: invalid JSON — ${e.message}`); return null; }
};
const exists = (p) => fs.existsSync(path.join(root, p));
const safeLocalPath = (raw) => {
  const clean = raw.split(/[?#]/, 1)[0];
  if (!clean || clean.startsWith("#")) return null;
  let decoded;
  try { decoded = decodeURIComponent(clean); } catch { return null; }
  if (decoded.startsWith("/")) decoded = decoded.slice(1);
  if (decoded.startsWith("./")) decoded = decoded.slice(2);
  if (decoded.includes("${") || decoded.includes("{{")) return null;
  return decoded;
};

const curriculum = json("data/learning-world.json");
const design = json("data/learning-design.json");
const searchIndex = json("data/search-index.json");
const sourceData = json("data/sources.json");
const issueIndex = json("issues/index.json");

if (curriculum) {
  const tracks = curriculum.tracks || [];
  const pillars = curriculum.pillars || [];
  const ids = tracks.map(t => t.id);
  if (tracks.length !== 32) errors.push(`Expected 32 disciplines; found ${tracks.length}`);
  if (new Set(ids).size !== ids.length) errors.push("Discipline IDs are not unique");
  if (pillars.length !== 5) errors.push(`Expected five learning batches; found ${pillars.length}`);

  const membership = new Map(ids.map(id => [id, 0]));
  for (const pillar of pillars) {
    for (const id of pillar.tracks || []) {
      if (!membership.has(id)) errors.push(`Batch ${pillar.id} references unknown discipline ${id}`);
      else membership.set(id, membership.get(id) + 1);
    }
  }
  for (const [id, count] of membership) if (count !== 1) errors.push(`${id} belongs to ${count} batches; expected exactly one`);

  let outlineCount = 0;
  let bilingualCount = 0;
  for (const track of tracks) {
    if (!pillarIds().has(track.pillar)) errors.push(`${track.id} has unknown batch ${track.pillar}`);
    if (!Array.isArray(track.stages) || track.stages.length !== 4) {
      errors.push(`${track.id} must have four stages`);
      continue;
    }
    for (const [si, stage] of track.stages.entries()) {
      if (!Array.isArray(stage.units) || stage.units.length !== 3) {
        errors.push(`${track.id} stage ${si + 1} must have three outline units`);
        continue;
      }
      for (const unit of stage.units) {
        outlineCount++;
        const fields = ["zh", "en", "desc", "descEn"];
        if (fields.every(k => typeof unit[k] === "string" && unit[k].trim())) bilingualCount++;
        else errors.push(`${track.id} has a unit missing bilingual title/description`);
      }
    }
    const maturity = track.contentMaturity;
    if (!maturity || !Number.isInteger(maturity.completeLessons) || !Number.isInteger(maturity.totalUnits)) {
      errors.push(`${track.id} has invalid contentMaturity metadata`);
    } else {
      if (maturity.completeLessons < 0 || maturity.completeLessons > maturity.totalUnits) errors.push(`${track.id} has out-of-range maturity count`);
      if (maturity.completeLessons > 0 && !exists(`data/lessons/${track.id}-foundations.json`) && track.id !== "logic") {
        warnings.push(`${track.id} claims completed lessons but no conventional lesson file was found; verify mapping`);
      }
    }
  }
  function pillarIds() { return new Set(pillars.map(p => p.id)); }
  if (outlineCount !== 384) errors.push(`Expected 384 outline units; found ${outlineCount}`);
  console.log(`Curriculum: ${tracks.length} disciplines, ${pillars.length} batches, ${outlineCount} bilingual outline entries (${bilingualCount} complete bilingual entries).`);
  const complete = tracks.reduce((n, t) => n + (t.contentMaturity?.completeLessons || 0), 0);
  console.log(`Declared complete lessons: ${complete} (outline entries are not counted as complete lessons).`);
}

if (design) {
  for (const key of ["learningCycle", "adaptiveRules", "questionLadder", "crossAxis", "courseTemplate"]) {
    if (!design[key]) errors.push(`Learning design is missing ${key}`);
  }
  if (!Array.isArray(design.courseTemplate?.required) || !Array.isArray(design.courseTemplate?.qualityGate)) {
    errors.push("Learning design courseTemplate required/qualityGate must be arrays");
  }
}

if (searchIndex) {
  if (!Array.isArray(searchIndex)) errors.push("Search index must be an array");
  else for (const item of searchIndex) {
    if (!item.path) errors.push("Search index entry is missing path");
    else {
      const local = safeLocalPath(item.path);
      if (local && !exists(local)) errors.push(`Search index path does not exist: ${item.path}`);
    }
  }
}

if (sourceData) {
  for (const record of sourceData.records || []) {
    const url = record.url || record.sourceUrl || record.canonicalUrl;
    if (url && !/^https:\/\//i.test(url)) errors.push(`Source URL must use HTTPS: ${record.id || "unknown"}`);
  }
}

if (issueIndex) {
  if (!Array.isArray(issueIndex)) errors.push("Issue index must be an array");
  else {
    const dates = new Set();
    const home = read("index.html");
    const latest = home.match(/<article id="latest-issue"[^>]*>[\s\S]*?<\/article>/) ||
      home.match(/<article[^>]*\bid="latest-issue"[^>]*>[\s\S]*?<\/article>/);
    for (const [i, item] of issueIndex.entries()) {
      const date = item.date;
      if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
          Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date) {
        errors.push("Issue has invalid calendar date: " + date);
        continue;
      }
      if (dates.has(date)) errors.push("Duplicate issue date: " + date);
      dates.add(date);
      if (i > 0 && issueIndex[i - 1].date <= date) errors.push("Issue dates must be strictly descending");
      if (item.issue !== issueIndex.length - i) errors.push("Non-contiguous actual publication number: " + date);
      if (date >= "2026-12-24" && Object.hasOwn(item, "day")) errors.push("New issues must not have course-day numbering: " + date);
      if (!item.title?.zh?.trim() || !item.title?.en?.trim()) errors.push("Issue missing bilingual title: " + date);
      for (const [key, extension] of [["htmlPath", "html"], ["markdownPath", "md"]]) {
        const expected = "issues/" + date + "." + extension;
        if (item[key] !== expected || !exists(expected)) errors.push("Missing or mismatched issue archive: " + expected);
        else if (fs.statSync(path.join(root, expected)).size < 500) errors.push("Issue file too short: " + expected);
      }
      if (!home.includes('href="' + item.htmlPath + '"')) errors.push("Homepage archive link missing: " + date);
      if (Array.isArray(searchIndex) && searchIndex.filter(x => x.path === item.htmlPath).length !== 1) errors.push("Issue must have one search record: " + date);
      if (i === 0 && (!latest || !latest[0].includes('href="' + item.htmlPath + '"'))) errors.push("Homepage latest issue is stale: " + date);
    }
    for (const file of fs.readdirSync(path.join(root, "issues"))) {
      if (/^\d{4}-\d{2}-\d{2}\.(html|md)$/.test(file) && !dates.has(file.slice(0,10))) errors.push("Unindexed issue archive: " + file);
    }
    console.log("Journal: " + dates.size + " actual archived publications; date, numbering, links and search checked.");
  }
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (![".git", "node_modules"].includes(entry.name)) walk(rel);
    } else if (entry.name.endsWith(".html")) htmlFiles.push(rel);
  }
}
walk(".");
for (const file of htmlFiles) {
  const html = read(file);
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  for (const [i, match] of scripts.entries()) {
    const attrs = match[1] || "";
    if (/\bsrc\s*=/.test(attrs)) {
      const src = attrs.match(/\bsrc=["']([^"']+)["']/)?.[1];
      const resolved = src && path.posix.normalize(path.posix.join(path.posix.dirname(file), src));
      if (!["assets/editorial.js","assets/workbench-core.js","assets/workbench.js","assets/english-lab.js","assets/press.js","assets/press-v2.js"].includes(resolved) || !exists(resolved)) errors.push(`${file}: unapproved script import`);
      else try { new vm.Script(read(resolved), {filename: resolved}); } catch(e) { errors.push(`${resolved}: syntax error — ${e.message}`); }
    }
    const type = attrs.match(/\btype=["']([^"']+)["']/i)?.[1];
    if (!type || /javascript|module/i.test(type)) {
      try { new vm.Script(match[2], { filename: `${file}#script-${i + 1}` }); }
      catch (e) { errors.push(`${file}: inline JavaScript syntax error — ${e.message}`); }
    }
  }
  for (const match of html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const raw = match[1].trim();
    if (!raw || /^(?:https?:|mailto:|tel:|javascript:|data:|blob:|#)/i.test(raw)) continue;
    const local = safeLocalPath(raw);
    if (!local) continue;
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(file), local));
    if (!target.startsWith("..") && !exists(target)) errors.push(`${file}: broken local reference ${raw} -> ${target}`);
  }
}
console.log(`HTML: inspected ${htmlFiles.length} files for inline JavaScript syntax and local references.`);
console.log(`Search records: ${Array.isArray(searchIndex) ? searchIndex.length : 0}; source records: ${sourceData?.records?.length || 0}.`);

for (const warning of warnings) console.warn(`WARN: ${warning}`);
if (errors.length) {
  console.error(`\nValidation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log("\nStatic validation passed.");

// Independent English archive. Dates are real published dates, not course-day numbers.
const english = JSON.parse(read("english/index.json"));
const englishHome = read("english/index.html");
const englishSeen = new Set();
if (!Array.isArray(english) || !english.length) throw new Error("English archive is empty");
for (const [i, entry] of english.entries()) {
  const {date, htmlPath} = entry;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) ||
      new Date(date).toISOString().slice(0,10) !== date || englishSeen.has(date) ||
      (i > 0 && english[i-1].date <= date)) throw new Error("Invalid or duplicate English date: " + date);
  englishSeen.add(date);
  if (htmlPath !== "english/" + date + ".html" || !exists(htmlPath) ||
      !entry.title?.zh || !entry.title?.en || entry.minutes < 30 || entry.minutes > 45 ||
      entry.words < 250 || entry.words > 450)
    throw new Error("Incomplete English index entry: " + date);
  const lessonHtml = read(htmlPath);
  const passages = [...lessonHtml.matchAll(/<p class="passage" lang="en" data-read>([\s\S]*?)<\/p>/g)];
  const passageWords = passages.reduce((n, p) => n + p[1].trim().split(/\s+/).length, 0);
  const readTargets = [...lessonHtml.matchAll(/<p\b[^>]*\bdata-read(?:\s|>)/g)];
  if (!passages.length || passageWords !== entry.words || readTargets.length !== passages.length)
    throw new Error("English passage length or TTS target mismatch: " + date);
  if (!englishHome.includes('href="' + date + '.html"') ||
      searchIndex.filter(x => x.path === htmlPath).length !== 1)
    throw new Error("English archive or search link missing: " + date);
}
for (const name of fs.readdirSync(path.join(root, "english"))) {
  if (/^\d{4}-\d{2}-\d{2}\.html$/.test(name) && !englishSeen.has(name.slice(0,10)))
    throw new Error("Unindexed English lesson: " + name);
}
if (!read("index.html").includes('href="english/index.html"') ||
    searchIndex.filter(x => x.path === "english/index.html").length !== 1)
  throw new Error("Independent English navigation or search entry missing");
console.log("English: " + english.length + " archived lessons; unique dates, duration, word count, navigation and search checked.");

// Editorial landing pages: validate stable navigation, real article links and source records.
// This is structural validation, not scholarly review of claims or learning outcomes.
const front = read("index.html");
for (const id of ["latest-issue","journal","topics","learning","studio","archive","explore","missions","library"]) {
  if (front.match(new RegExp('id="' + id + '"', "g"))?.length !== 1)
    throw new Error("Missing or duplicate editorial section: " + id);
}
if (!front.includes('href="topics/index.html"') || !front.includes('href="english/index.html"'))
  throw new Error("Missing topical or English front-page navigation");
const topicalHub = read("topics/index.html");
let topicCount = 0;
for (const name of fs.readdirSync(path.join(root, "topics"))) {
  if (name === "index.html" || !name.endsWith(".html")) continue;
  const article = read("topics/" + name);
  if (!topicalHub.includes('href="' + name + '"') ||
      searchIndex.filter(x => x.path === "topics/" + name).length !== 1)
    throw new Error("Feature not listed in topical hub or search: " + name);
  if (article.length < 3000 || !article.includes('lang="en"') ||
      !article.includes("Sources &amp; evidence") ||
      (article.match(/href="https:\/\//g) || []).length < 2)
    throw new Error("Feature lacks substantive structure or sources: " + name);
  topicCount++;
}
console.log("Editorial features: " + topicCount + " indexed bilingual articles with source links; stable front-page navigation checked.");

// Long-form research features: require the visible evidence / practice / source path.
const newResearchFeatures = ["retrieval-practice.html","transformer-attention.html","auction-design.html"];
for (const filename of newResearchFeatures) {
  const article = read("topics/" + filename);
  for (const section of ["mechanism","evidence","limits","practice","output","sources"]) {
    if (article.match(new RegExp('id="' + section + '"', "g"))?.length !== 1)
      throw new Error("Missing deep feature section " + section + " in " + filename);
  }
  if ((article.match(/<details>/g) || []).length !== 3 ||
      (article.match(/lang="en"/g) || []).length < 15 ||
      !front.includes('href="topics/' + filename + '"'))
    throw new Error("Deep feature practice, bilingual explanation or front page missing: " + filename);
}
console.log("Research dossier structure: 3 new features, each with evidence, limits, 3 hidden-answer checks, output and sources.");

// Reading library: check metadata, anchored navigation and archive discoverability.
const readingCatalog = JSON.parse(read("reading/index.json"));
const readingPage = read("reading/index.html");
const readingIds = new Set();
if (!Array.isArray(readingCatalog) || readingCatalog.length < 1) throw new Error("Empty reading library");
if (!front.includes('href="reading/index.html"') || searchIndex.filter(x=>x.path==="reading/index.html").length!==1) throw new Error("Reading entry is missing");
for (const item of readingCatalog) {
  if (!item.id || readingIds.has(item.id) || !item.title || !item.en || !item.author || !item.originalDate || !item.verified || !item.added || !item.scope || !item.location || !item.zh || !item.eng || !item.task || !/^https:\/\//.test(item.source)) throw new Error("Incomplete reading source: "+item.id);
  readingIds.add(item.id);
  if (!readingPage.includes('id="'+item.id+'"') || !readingPage.includes('href="'+item.source+'"') || searchIndex.filter(x=>x.path==="reading/index.html#"+item.id).length!==1) throw new Error("Reading item missing page/source/search: "+item.id);
}
for (const file of ["competition.html","digital-economy.html","innovation.html","counterfactual-ai.html"]) if(!readingPage.includes('href="'+file+'"')) throw new Error("Reading room missing: "+file);
console.log("Reading library: "+readingIds.size+" curated entries, source metadata, links, search and historic reading rooms checked.");

// Guided inquiry: stable entry points, substantive bilingual tasks and source references.
const inquiry = read("inquiry.html");
for (const id of ["method","industry","science","perception","output"]) if (inquiry.match(new RegExp('id="'+id+'"',"g"))?.length!==1) throw new Error("Missing inquiry section: "+id);
for (const p of ["index.html","research.html","workbench.html"]) if(!read(p).includes('href="inquiry.html"')) throw new Error("Missing inquiry entry: "+p);
if(searchIndex.filter(x=>x.path==="inquiry.html").length!==1 || !inquiry.includes('href="research.html#title"') || (inquiry.match(/lang="en"/g)||[]).length<12 || (inquiry.match(/href="https:\/\//g)||[]).length<3 || !inquiry.includes("教学假设") || !inquiry.includes("3.75")) throw new Error("Incomplete inquiry practice, source or search structure");
console.log("Inquiry lab: three guided projects, source links, bilingual tasks, existing private research workflow and entry points checked.");

// Plain-language labels: only navigation/feature names, not real scientific terminology.
for(const p of ["index.html","inquiry.html","research.html","workbench.html","english/index.html","english/lab.html","data/search-index.json","world.html","quality.html","lesson.html"]){const body=read(p);if(/问题实验室|研究实验室|个人研究室|英语实验室|成长实验|Inquiry Lab|English Lab|Research Lab/i.test(body))throw new Error("Outdated reader-facing terminology: "+p);}
console.log("Plain-language navigation checked; existing paths preserved.");

// The current site is intentionally unbranded. Dated historical files stay intact.
for(const p of ["index.html","inquiry.html","research.html","explore.html","field-guide.html","workbench.html","data/search-index.json","english/index.html","english/lab.html","reading/index.html","topics/index.html","world.html"]){if(/惊奇与探索|Wonder\s*(?:&amp;|&)\s*Discovery|问题与探索|探索笔记|世界探索|探索指南/i.test(read(p)))throw new Error("Old public label: "+p);}
console.log("Unbranded homepage and plain reader-facing names checked.");

// Functional name for the existing learning page; technical paths are unchanged.
for(const p of ["index.html","workbench.html","inquiry.html","english/index.html","english/lab.html","english/press/index.html","english/press/ai-and-energy.html","lesson.html","assets/workbench.js","data/search-index.json"]){if(/工作台|Learning Desk/i.test(read(p)))throw new Error("Old learning label: "+p);}
console.log("Learning labels checked.");

// Reader-first entry points must survive daily cover replacements.
const readerStart = front.match(/<section[^>]*id="reader-start"[\s\S]*?<\/section>/)?.[0];
if (!readerStart || front.indexOf(readerStart) > front.indexOf('id="journal"') || !readerStart.includes('data-lang-part="zh"') || !readerStart.includes('data-lang-part="en"')) throw new Error("Missing bilingual reader purpose before latest issue");
for (const target of ["#journal","topics/index.html","english/press/index.html"]) if (!readerStart.includes('href="'+target+'"')) throw new Error("Missing reader start route: "+target);
for (const id of ["technology","nature","business","mind-arts"]) if (!topicalHub.includes('id="'+id+'"') || !topicalHub.includes('href="#'+id+'"')) throw new Error("Missing topic group or quick link: "+id);
console.log("Reader purpose and grouped topic routes checked.");

if (!englishHome.includes('id="english-start"') || !englishHome.includes('id="english-start-read"') || !englishHome.includes('id="english-start-practice"') || !englishHome.includes('href="lab.html#review"') || !englishHome.includes("lessons=d;latest();render();review()")) throw new Error("Missing current English lesson or practice routes");
console.log("Latest English lesson and read/practice/review paths checked.");
