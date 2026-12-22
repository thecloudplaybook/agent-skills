// Validates the repo's skills and keeps manifests, README, and docs in sync.
// Run with `npm run check`. Rules are described in AGENTS.md.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument } from "yaml";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");

const CATEGORIES = new Set([
  "getting-started",
  "agentic-ai-engineering",
  "agentic-software-engineering",
  "context-engineering",
  "ai-system-design",
  "ai-platform-engineering",
  "ai-security",
  "ai-reliability-evals",
  "ai-finops",
  "engineering-leadership",
]);
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ROUTER = "ask-cloud-playbook";

const failures = [];
const fail = (msg) => failures.push(msg);

function skillDirs(bucket) {
  const dir = join(root, bucket);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort();
}

function checkSkill(bucket, name, { placeholderName = false } = {}) {
  const where = `${bucket}/${name}/SKILL.md`;
  const path = join(root, where);
  if (!existsSync(path)) return fail(`${bucket}/${name}: missing SKILL.md`);

  const match = readFileSync(path, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return fail(`${where}: no frontmatter block`);

  const doc = parseDocument(match[1], { strict: true, uniqueKeys: true });
  if (doc.errors.length > 0) {
    return fail(`${where}: ${doc.errors[0].message.split("\n")[0]}`);
  }
  const data = doc.toJS() ?? {};

  if (!placeholderName && data.name !== name) fail(`${where}: name "${data.name}" must match folder "${name}"`);
  if (!NAME_RE.test(name) || name.length > 64) fail(`${where}: invalid skill name "${name}"`);
  if (typeof data.description !== "string" || data.description.trim() === "") {
    fail(`${where}: missing description`);
  } else if (data.description.length > 1024) {
    fail(`${where}: description is over 1024 characters`);
  }
  const cat = data.metadata?.category;
  if (!CATEGORIES.has(cat)) fail(`${where}: metadata.category "${cat}" is not an allowed slug (see AGENTS.md)`);
  if ("disable-model-invocation" in data && typeof data["disable-model-invocation"] !== "boolean") {
    fail(`${where}: disable-model-invocation must be true or false`);
  }
}

const shipped = skillDirs("skills");
const drafts = skillDirs("in-progress");

for (const name of shipped) checkSkill("skills", name);
for (const name of drafts) checkSkill("in-progress", name);
// The template must parse too; its name is a placeholder, so skip the folder-name match.
checkSkill("templates", "skill-template", { placeholderName: true });

for (const name of shipped) {
  if (drafts.includes(name)) fail(`${name}: exists in both skills/ and in-progress/`);
}

// Manifest lists exactly the shipped skills.
const plugin = JSON.parse(read(".claude-plugin/plugin.json"));
const listed = (plugin.skills ?? []).map((p) => p.replace(/^\.\//, "").replace(/\/$/, ""));
for (const name of shipped) {
  if (!listed.includes(`skills/${name}`)) fail(`.claude-plugin/plugin.json: missing ./skills/${name}`);
}
for (const p of listed) {
  if (!p.startsWith("skills/") || !shipped.includes(p.slice("skills/".length))) {
    fail(`.claude-plugin/plugin.json: lists ${p}, which is not a folder under skills/`);
  }
}

// Versions agree.
const versions = {
  "package.json": JSON.parse(read("package.json")).version,
  ".claude-plugin/plugin.json": plugin.version,
  ".claude-plugin/marketplace.json": JSON.parse(read(".claude-plugin/marketplace.json")).plugins?.[0]?.version,
};
if (new Set(Object.values(versions)).size !== 1) {
  fail(`versions differ: ${Object.entries(versions).map(([f, v]) => `${f}=${v}`).join(", ")}`);
}

// README links every shipped skill; docs and tests exist; the router mentions it.
const readme = read("README.md");
const router = existsSync(join(root, `skills/${ROUTER}/SKILL.md`)) ? read(`skills/${ROUTER}/SKILL.md`) : "";
if (!router) fail(`skills/${ROUTER}: router skill is missing`);
for (const name of shipped) {
  if (!readme.includes(`(./skills/${name}/SKILL.md)`)) fail(`README.md: no link to ./skills/${name}/SKILL.md`);
  if (!existsSync(join(root, `docs/skills/${name}.md`))) fail(`docs/skills/${name}.md: missing docs page`);
  if (!existsSync(join(root, `tests/${name}/test-cases.md`))) fail(`tests/${name}/test-cases.md: missing`);
  if (name !== ROUTER && router && !router.includes(`/${name}`)) fail(`skills/${ROUTER}/SKILL.md: does not route to /${name}`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  console.error(`\n${failures.length} problem(s). See AGENTS.md for the rules.`);
  process.exit(1);
}
console.log(`OK: ${shipped.length} shipped skill(s), ${drafts.length} draft(s).`);
