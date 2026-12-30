// Create/update one real GitHub repository per skill: novence974/skill-<name>
// Needs a token with repo creation permission in GH_TOKEN (fine-grained PAT
// with Administration + Contents write on all repositories, or classic repo scope).
// Usage: GH_TOKEN=... node scripts/sync-skill-repos.mjs [--offset N] [--limit N] [--dry-run]
// Resumable: existing repos are updated only when their tree differs; progress
// is printed per skill so a stopped run can continue with --offset.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const OWNER = process.env.OWNER || "novence974";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const OFFSET = arg("--offset", 0), LIMIT = arg("--limit", Infinity);
const DRY = args.includes("--dry-run");
if (!TOKEN && !DRY) { console.error("GH_TOKEN is required"); process.exit(1); }

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(method, path, body) {
  for (let attempt = 0; ; attempt++) {
    const r = await fetch("https://api.github.com" + path, {
      method,
      headers: { Authorization: `Bearer ${TOKEN}`, Accept: "application/vnd.github+json",
                 "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined
    });
    if (r.status === 403 || r.status === 429) {
      const reset = Number(r.headers.get("x-ratelimit-reset") || 0) * 1000;
      const wait = Math.min(Math.max(reset - Date.now(), 60000), 3600000);
      console.log(`rate limited, waiting ${Math.round(wait / 1000)}s`);
      await sleep(wait); continue;
    }
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch {}
    return { status: r.status, json };
  }
}
function walk(dir, base = dir, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, base, out);
    else out.push(relative(base, p));
  }
  return out;
}
const treeData = JSON.parse(readFileSync("skills-tree-data.json", "utf8"));
if (!Array.isArray(treeData.branches)) throw new Error("skills-tree-data.json is missing its branches array");
const allSkills = treeData.branches.flatMap(branch => {
  if (!Array.isArray(branch.skills)) throw new Error(`Invalid skills list for branch ${branch.name}`);
  return branch.skills.map(skill => ({
    name: skill.name,
    letter: branch.name,
    title: skill.title,
    desc: skill.description,
  }));
});
const skills = allSkills.slice(OFFSET, OFFSET + LIMIT);
console.log(`${skills.length} skills (offset ${OFFSET})${DRY ? " [dry-run]" : ""}`);
let done = 0, failed = 0;
for (const [i, s] of skills.entries()) {
  const repo = `skill-${s.name}`;
  const dir = join("skills", s.letter, s.name);
  try {
    if (!existsSync(dir)) throw new Error("missing folder " + dir);
    const files = walk(dir);
    if (DRY) { console.log(`[dry] ${repo}: ${files.length} files`); done++; continue; }
    let r = await api("GET", `/repos/${OWNER}/${repo}`);
    if (r.status === 404) {
      r = await api("POST", "/user/repos", {
        name: repo, private: false, auto_init: false,
        description: (s.title || s.name).slice(0, 340),
        homepage: `https://allskills-novence.vercel.app/skill/${s.letter}/${s.name}`
      });
      if (r.status !== 201) throw new Error("create " + r.status + " " + (r.json?.message || ""));
      console.log(`created ${repo}`);
      await sleep(1200); // stay under secondary rate limits on repo creation
    } else if (r.status !== 200) throw new Error("get " + r.status);
    // Build tree from local files (.b64 decoded back to the original binary)
    const tree = [];
    for (const f of files) {
      const raw = readFileSync(join(dir, f));
      const isB64 = f.endsWith(".b64");
      const content = isB64 ? Buffer.from(raw.toString("utf8").replace(/\s+/g, ""), "base64") : raw;
      const blob = await api("POST", `/repos/${OWNER}/${repo}/git/blobs`,
        { content: content.toString("base64"), encoding: "base64" });
      if (blob.status !== 201) throw new Error("blob " + f + " " + blob.status);
      tree.push({ path: isB64 ? f.slice(0, -4) : f, mode: "100644", type: "blob", sha: blob.json.sha });
    }
    const head = await api("GET", `/repos/${OWNER}/${repo}/git/ref/heads/main`);
    const parent = head.status === 200 ? head.json.object.sha : null;
    let parentTree = null;
    if (parent) {
      const c = await api("GET", `/repos/${OWNER}/${repo}/git/commits/${parent}`);
      parentTree = c.json?.tree?.sha || null;
    }
    const treeRes = await api("POST", `/repos/${OWNER}/${repo}/git/trees`, { tree });
    if (treeRes.status !== 201) throw new Error("tree " + treeRes.status);
    if (parentTree === treeRes.json.sha) { console.log(`unchanged ${repo}`); done++; continue; }
    const commit = await api("POST", `/repos/${OWNER}/${repo}/git/commits`, {
      message: `Sync ${s.name} from all-skills`, tree: treeRes.json.sha,
      parents: parent ? [parent] : []
    });
    if (commit.status !== 201) throw new Error("commit " + commit.status);
    const ref = parent
      ? await api("PATCH", `/repos/${OWNER}/${repo}/git/refs/heads/main`, { sha: commit.json.sha })
      : await api("POST", `/repos/${OWNER}/${repo}/git/refs`, { ref: "refs/heads/main", sha: commit.json.sha });
    if (ref.status >= 300) throw new Error("ref " + ref.status + " " + (ref.json?.message || ""));
    console.log(`[${OFFSET + i + 1}] synced ${repo} (${files.length} files)`);
    done++;
  } catch (e) {
    failed++;
    console.error(`FAILED ${repo}: ${e.message} (resume with --offset ${OFFSET + i})`);
  }
}
console.log(`done=${done} failed=${failed}`);
process.exit(failed ? 1 : 0);
