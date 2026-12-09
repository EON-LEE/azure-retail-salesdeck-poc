// Builds the demo-site catalog page, README tables and the idea pool from docs/poc-catalog.json
// and the candidate tables in docs/research/12–15.
// Usage: node docs/report/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const docs = join(root, "docs");
const catalog = JSON.parse(readFileSync(join(docs, "poc-catalog.json"), "utf8"));
const { areas, models, pocs, promoted = {} } = catalog;

// ---------- 1) Validate the curated catalog ----------
const PROV = { azure: "Azure 직접 제공", service: "Azure AI 서비스", partner: "파트너 (예외)", selfhost: "자체 호스팅 (예외)" };
const modelIds = new Set(models.map((m) => m.id));
const provOf = Object.fromEntries(models.map((m) => [m.id, m.prov]));
for (const m of models) if (!PROV[m.prov]) throw new Error(`model ${m.id}: prov must be one of ${Object.keys(PROV).join("/")}`);
const ids = new Set();
for (const p of pocs) {
  for (const k of ["id", "area", "slug", "name", "wave", "effort", "screen", "models", "services", "refs"]) {
    if (p[k] === undefined) throw new Error(`${p.id ?? "?"}: missing "${k}"`);
  }
  if (ids.has(p.id)) throw new Error(`duplicate id ${p.id}`);
  ids.add(p.id);
  if (!areas[p.area] || p.id[0] !== p.area) throw new Error(`${p.id}: bad area ${p.area}`);
  if (![1, 2, 3].includes(p.wave)) throw new Error(`${p.id}: wave must be 1/2/3`);
  if (!["S", "M", "L"].includes(p.effort)) throw new Error(`${p.id}: effort must be S/M/L`);
  for (const m of [...p.models, ...(p.alt || [])]) if (!modelIds.has(m)) throw new Error(`${p.id}: unknown model "${m}"`);
  // Azure-first rule: primary stacks may only use Azure-provided models or Azure AI services.
  for (const m of p.models) {
    if (!["azure", "service"].includes(provOf[m])) throw new Error(`${p.id}: "${m}" is ${provOf[m]}; move it to "alt" (exception option)`);
  }
}
for (const [src, to] of Object.entries(promoted)) {
  if (!ids.has(to)) throw new Error(`promoted ${src} -> unknown demo ${to}`);
}

// ---------- 2) Idea pool from research candidate tables ----------
const SOURCES = [
  { file: "12-demo-ideas-microsoft.md", label: "Microsoft 샘플", col: { name: 1, screen: 2, ref: 3, stack: 4, effort: 5, overlap: 6 } },
  { file: "13-demo-ideas-competitors.md", label: "경쟁사 데모", col: { name: 1, screen: 2, ref: 3, stack: 4, effort: 5, overlap: 6 } },
  { file: "14-demo-ideas-korea-asia.md", label: "한국·아시아", col: { name: 2, screen: 3, ref: 4, stack: 5, effort: 6, overlap: 7 } },
  { file: "15-demo-ideas-global-retailers.md", label: "글로벌 리테일러", col: { name: 1, screen: 2, ref: 3, stack: 4, effort: 5, overlap: 6 } },
];
const ROW = /^\|\s*((?:M|X|14|15)-[A-I]\d+)\s*(?:★)?\s*\|/;
const clean = (s = "") =>
  s.replace(/\[([^\]]+)\]\((?:[^)]+)\)/g, "$1").replace(/\*\*|`/g, "").replace(/<br\s*\/?>/g, " ").replace(/\s+/g, " ").trim();
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);
const firstUrl = (s = "") => (s.match(/\((https?:\/\/[^)\s]+)\)/) || s.match(/(https?:\/\/[^\s)|]+)/) || [])[1] || "";

const ideas = [];
const seen = new Set();
let dropDup = 0;
let dropPromoted = 0;
for (const src of SOURCES) {
  const text = readFileSync(join(docs, "research", src.file), "utf8");
  for (const line of text.split(/\r?\n/)) {
    const m = ROW.exec(line);
    if (!m) continue;
    const id = m[1];
    if (seen.has(id)) continue;
    seen.add(id);
    const cells = line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map((c) => c.trim());
    const get = (k) => cells[src.col[k]] ?? "";
    const overlap = clean(get("overlap"));
    if (promoted[id]) { dropPromoted++; continue; }
    if (/^중복/.test(overlap)) { dropDup++; continue; }
    let name = clean(get("name"));
    const kr = /\[KR\]/.test(name);
    name = name.replace(/\s*\[KR\]\s*/g, " ").trim();
    const area = id.replace(/^(M|X|14|15)-/, "")[0];
    ideas.push({
      id, area, name, kr,
      screen: cut(clean(get("screen")), 220),
      ref: cut(clean(get("ref")), 170),
      u: firstUrl(get("ref")),
      stack: cut(clean(get("stack")), 170),
      effort: (clean(get("effort")).match(/[SML]/) || ["-"])[0],
      overlap: cut(overlap, 60),
      src: src.label,
      file: src.file,
    });
  }
}
ideas.sort((a, b) => (a.area + a.id < b.area + b.id ? -1 : 1));

// ---------- 3) Report page ----------
const pageData = { ...catalog, ideas };
const json = JSON.stringify(pageData).replace(/</g, "\\u003c");
const template = readFileSync(join(here, "template.html"), "utf8");
if (!template.includes("__CATALOG_JSON__")) throw new Error("template is missing __CATALOG_JSON__");
writeFileSync(join(here, "index.html"), template.replace("__CATALOG_JSON__", json), "utf8");

// ---------- 4) README tables and idea pool doc ----------
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const modelName = Object.fromEntries(models.map((m) => [m.id, m.name]));
const byId = (a, b) => (a.id < b.id ? -1 : 1);
const count = (w) => pocs.filter((p) => p.wave === w).length;

const demoTable = [
  `만들 데모 ${pocs.length}개 · Wave 1 ${count(1)} · Wave 2 ${count(2)} · Wave 3 ${count(3)} · 아이디어 풀 ${ideas.length}개 (기준일 ${catalog.updated})`,
  "",
  "| ID | 데모 | 화면 (입력 → 출력) | 모델 | 난이도 | Wave | 시작점 |",
  "|---|---|---|---|---|---|---|",
  ...[...pocs].sort(byId).map((p) => {
    const base = p.base ? (p.base.u ? `[${cell(p.base.name)}](${p.base.u})` : cell(p.base.name)) : "";
    const ms = p.models.map((m) => modelName[m]).join(", ") + (p.alt && p.alt.length ? ` (예외 옵션: ${p.alt.map((m) => modelName[m]).join(", ")})` : "");
    return `| ${p.id} | **${cell(p.name)}**${p.kr ? " (KR)" : ""} | ${cell(p.screen)} | ${cell(ms)} | ${p.effort} | W${p.wave} | ${base} |`;
  }),
].join("\n");

const usedBy = {};
for (const p of pocs) for (const m of p.models) (usedBy[m] ||= []).push(p.id);
const altBy = {};
for (const p of pocs) for (const m of p.alt || []) (altBy[m] ||= []).push(p.id);
const modelTable = [
  "| 종류 | 모델 | 제공 | 상태 | 리전 | 가격 | 쓰는 데모 |",
  "|---|---|---|---|---|---|---|",
  ...models.map((m) => `| ${cell(m.kind)} | ${cell(m.name)} | ${PROV[m.prov]} | ${cell(m.status)} | ${cell(m.region)} | ${cell(m.price)} | ${(usedBy[m.id] || []).join(", ")}${altBy[m.id] ? ` 예외 옵션: ${altBy[m.id].join(", ")}` : ""} |`),
].join("\n");

const coverageTable = [
  "| 점검 기준 | 점검 결과 (보강 전) | 보강한 데모 | 상세 |",
  "|---|---|---|---|",
  ...(catalog.coverage || []).map((c) => `| ${cell(c.lens)} | ${cell(c.before)} | ${cell(c.fix)} | [${c.src}](docs/research/${c.src}) |`),
].join("\n");

function replaceBlock(text, name, body) {
  const S = `<!-- ${name}:START -->`;
  const E = `<!-- ${name}:END -->`;
  const i = text.indexOf(S);
  const j = text.indexOf(E);
  if (i === -1 || j === -1 || j < i) throw new Error(`README.md is missing the ${name} markers`);
  return text.slice(0, i + S.length) + "\n" + body + "\n" + text.slice(j);
}
let readme = readFileSync(join(root, "README.md"), "utf8");
readme = replaceBlock(readme, "CATALOG", demoTable);
readme = replaceBlock(readme, "COVERAGE", coverageTable);
readme = replaceBlock(readme, "MODELS", modelTable);
writeFileSync(join(root, "README.md"), readme, "utf8");

const pool = [
  "# 아이디어 풀",
  "",
  `> 자동 생성 파일이다(\`node docs/report/build.mjs\`). 조사 파일 12–15의 후보 중 만들 데모로 올린 것(${dropPromoted}개)과 기존 데모와 같은 것(${dropDup}개)을 뺀 ${ideas.length}개다. 상세 근거는 각 조사 파일에 있다.`,
  "",
];
for (const a of Object.keys(areas)) {
  const list = ideas.filter((x) => x.area === a);
  if (!list.length) continue;
  pool.push(`## ${a} ${areas[a]} (${list.length})`, "", "| ID | 아이디어 | 화면 | 레퍼런스 | 난이도 | 출처 |", "|---|---|---|---|---|---|");
  for (const x of list) {
    const ref = x.u ? `[${cell(x.ref)}](${x.u})` : cell(x.ref);
    pool.push(`| ${x.id} | ${cell(x.name)}${x.kr ? " (KR)" : ""} | ${cell(x.screen)} | ${ref} | ${x.effort} | [${x.src}](research/${x.file}) |`);
  }
  pool.push("");
}
writeFileSync(join(docs, "idea-pool.md"), pool.join("\n"), "utf8");

// Scenario-only list: names and input → output, nothing else.
const scen = ["# 데모 시나리오", "", `> 자동 생성 파일이다(\`node docs/report/build.mjs\`). 만들 데모 ${pocs.length}개의 시나리오만 영역별로 모았다.`, ""];
for (const a of Object.keys(areas)) {
  const list = pocs.filter((p) => p.area === a).sort(byId);
  scen.push(`## ${a}. ${areas[a]} (${list.length})`, "");
  for (const p of list) scen.push(`- **${p.id} ${p.name}** — ${p.screen}`);
  scen.push("");
}
writeFileSync(join(docs, "scenarios.md"), scen.join("\n"), "utf8");

console.log(`Built: ${pocs.length} demos (W1 ${count(1)}, W2 ${count(2)}, W3 ${count(3)}), ${models.length} models, ${ideas.length} ideas (dropped ${dropPromoted} promoted, ${dropDup} duplicates).`);
