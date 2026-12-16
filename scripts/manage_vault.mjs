#!/usr/bin/env node
/**
 * ISR Vault Management CLI for CardSleevePlanner.com (fuxion.site model)
 * Commands:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count N
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function loadPlan() {
  if (!fs.existsSync(PLAN_PATH)) {
    console.error("Error: data/seo-plan.json not found.");
    process.exit(1);
  }
  const raw = fs.readFileSync(PLAN_PATH, "utf8").trim();
  if (raw.startsWith("[")) {
    return JSON.parse(raw);
  }
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function savePlan(items) {
  const lines = items.map((item) => JSON.stringify(item));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
}

function isLive(item, todayIso) {
  if (item.seoStatus === "indexed") return true;
  if (item.seoStatus === "vault" && item.releaseAt && todayIso >= item.releaseAt) {
    return true;
  }
  return false;
}

function printStatus(items) {
  const todayIso = getTodayIso();
  const indexed = items.filter((i) => i.seoStatus === "indexed");
  const vault = items.filter((i) => i.seoStatus === "vault");
  const liveNow = items.filter((i) => isLive(i, todayIso));
  const completed = items.filter((i) => i.status === "completed");
  const pending = items.filter((i) => i.status !== "completed");
  const withImage = items.filter((i) => i.requiresImage === true);

  console.log("=== CardSleevePlanner.com ISR Vault Status ===");
  console.log(`Date (UTC):         ${todayIso}`);
  console.log(`Total Planned:      ${items.length}`);
  console.log(`Completed on Disk:  ${completed.length} / ${items.length} (Pending: ${pending.length})`);
  console.log(`Day-1 Indexed:      ${indexed.length} (${((indexed.length / items.length) * 100).toFixed(1)}%)`);
  console.log(`Scheduled Vault:    ${vault.length} (${((vault.length / items.length) * 100).toFixed(1)}%)`);
  console.log(`Live & Indexable:   ${liveNow.length}`);
  console.log(`Image Cap Items:    ${withImage.length} (requiresImage: true)`);

  const byCluster = new Map();
  for (const i of items) {
    const cur = byCluster.get(i.cluster) || { total: 0, indexed: 0, vault: 0, live: 0 };
    cur.total++;
    if (i.seoStatus === "indexed") cur.indexed++;
    else cur.vault++;
    if (isLive(i, todayIso)) cur.live++;
    byCluster.set(i.cluster, cur);
  }
  console.log("\n--- Breakdown by Cluster ---");
  for (const [cluster, c] of byCluster.entries()) {
    console.log(
      `  ${cluster.padEnd(32)} total=${String(c.total).padStart(3)}  day1=${String(c.indexed).padStart(2)}  vault=${String(c.vault).padStart(3)}  liveNow=${String(c.live).padStart(3)}`
    );
  }

  const byMonth = new Map();
  for (const i of vault) {
    const ym = (i.releaseAt || "unscheduled").slice(0, 7);
    byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
  }
  console.log("\n--- Monthly Vault Drip Schedule ---");
  for (const [ym, count] of [...byMonth.entries()].sort()) {
    console.log(`  ${ym}: ${count} articles`);
  }
}

function releaseManual(items, count) {
  const todayIso = getTodayIso();
  const candidates = items
    .filter((i) => i.seoStatus === "vault" && (!i.releaseAt || i.releaseAt > todayIso))
    .sort((a, b) => (a.releaseAt || "").localeCompare(b.releaseAt || ""));

  if (candidates.length === 0) {
    console.log("No future vault articles remaining to release.");
    return;
  }

  const toPromote = candidates.slice(0, count);
  const promotedSlugs = new Set(toPromote.map((p) => p.slug));

  for (const item of items) {
    if (promotedSlugs.has(item.slug)) {
      item.seoStatus = "indexed";
      item.releaseAt = todayIso;
      const articlePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
      if (fs.existsSync(articlePath)) {
        const data = JSON.parse(fs.readFileSync(articlePath, "utf8"));
        data.seoStatus = "indexed";
        data.releaseAt = todayIso;
        data.publishedAt = todayIso;
        data.updatedAt = todayIso;
        fs.writeFileSync(articlePath, JSON.stringify(data, null, 2) + "\n", "utf8");
      }
    }
  }

  savePlan(items);
  console.log(`Promoted ${toPromote.length} vault articles to seoStatus="indexed" (releaseAt=${todayIso}):`);
  for (const p of toPromote) {
    console.log(`  - [${p.cluster}] ${p.slug}`);
  }
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";
const plan = loadPlan();

if (cmd === "status") {
  printStatus(plan);
} else if (cmd === "release") {
  const countIdx = args.indexOf("--count");
  const count = countIdx !== -1 ? Number(args[countIdx + 1]) : 0;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Usage: node scripts/manage_vault.mjs release --count N");
    process.exit(1);
  }
  releaseManual(plan, count);
} else {
  console.error(`Unknown command: ${cmd}. Use 'status' or 'release --count N'.`);
  process.exit(1);
}
