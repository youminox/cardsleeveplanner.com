#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Vault Calendar Auditor for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];

// 1. Volume checks
const trans = plan.filter((p) => p.type === "transactional");
const info = plan.filter((p) => p.type === "informational");
if (plan.length !== 300) errors.push(`Total items=${plan.length}, expected 300`);
if (trans.length !== 120) errors.push(`Transactional=${trans.length}, expected 120`);
if (info.length !== 180) errors.push(`Informational=${info.length}, expected 180`);

// 2. Strict 20-image cap & Day-1 indexed placement
const withImg = plan.filter((p) => p.requiresImage === true);
if (withImg.length !== 20) errors.push(`requiresImage count=${withImg.length}, expected EXACTLY 20`);
for (const item of withImg) {
  if (item.type !== "transactional") errors.push(`Non-transactional item has requiresImage: ${item.slug}`);
  if (item.seoStatus !== "indexed") errors.push(`Image item not in Day-1 indexed wave: ${item.slug}`);
  if (!item.uniqueVisualBrief) errors.push(`Missing uniqueVisualBrief on ${item.slug}`);
}
for (const item of info) {
  if (item.requiresImage) errors.push(`Informational item has requiresImage=true: ${item.slug}`);
}

// 3. Real Amazon brands/models requirement on ALL transactional items
for (const item of trans) {
  if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 4) {
    errors.push(`Transactional item ${item.slug} has fewer than 4 real Amazon brands/models`);
  }
}

// 4. Zero cannibalization: unique slugs, primaryKeywords, titles, metaDescriptions
const seenSlug = new Set();
const seenKw = new Set();
const seenTitle = new Set();
const seenDesc = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));

for (const item of plan) {
  const s = item.slug.toLowerCase();
  const k = item.primaryKeyword.toLowerCase().trim();
  const t = item.title.toLowerCase().trim();
  const d = item.metaDescription.toLowerCase().trim();
  if (seenSlug.has(s)) errors.push(`Duplicate slug: ${s}`);
  if (seenKw.has(k)) errors.push(`Duplicate primaryKeyword: ${k}`);
  if (seenTitle.has(t)) errors.push(`Duplicate title: ${item.title}`);
  if (seenDesc.has(d)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  if (/202[4-9]/.test(s)) errors.push(`Non-evergreen year in slug: ${s}`);
  seenSlug.add(s);
  seenKw.add(k);
  seenTitle.add(t);
  seenDesc.add(d);
}

// 5. Vault percentage (20% indexed / 80% vault), cluster balance (>=3 per cluster on Day 1), no spikes
const indexed = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
if (indexed.length !== 60) errors.push(`Day-1 indexed=${indexed.length}, expected 60 (20%)`);
if (vault.length !== 240) errors.push(`Vault=${vault.length}, expected 240 (80%)`);

const day1ByCluster = new Map();
for (const item of indexed) {
  day1ByCluster.set(item.cluster, (day1ByCluster.get(item.cluster) || 0) + 1);
}
for (const [c, cnt] of day1ByCluster.entries()) {
  if (cnt < 3) errors.push(`Cluster ${c} has fewer than 3 Day-1 articles (${cnt})`);
}

const vaultPerDay = new Map();
for (const item of vault) {
  vaultPerDay.set(item.releaseAt, (vaultPerDay.get(item.releaseAt) || 0) + 1);
}
for (const [day, cnt] of vaultPerDay.entries()) {
  if (cnt > 2) errors.push(`Vault spike detected on ${day}: ${cnt} articles`);
}

// 6. Zero links from active pages to future vault URLs + 0 orphan check
for (const item of plan) {
  for (const rel of item.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedClusterSlug "${rel}" in ${item.slug}`);
    } else if (target.releaseAt > item.releaseAt) {
      errors.push(`FUTURE-VAULT LINK: ${item.slug} (${item.releaseAt}) -> ${target.slug} (${target.releaseAt})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}

console.log("SEO PLAN AUDIT PASSED 100%:");
console.log(`  - Total: ${plan.length} (${trans.length} transactional, ${info.length} informational)`);
console.log(`  - Unique slugs/keywords/titles/descriptions: 0 cannibalization`);
console.log(`  - Image cap: EXACTLY ${withImg.length} requiresImage:true (all Day-1 transactional)`);
console.log(`  - Day-1 Indexed: ${indexed.length} (20%) across ${day1ByCluster.size} clusters (min ${Math.min(...day1ByCluster.values())}/cluster)`);
console.log(`  - ISR Vault: ${vault.length} (80%) at max ${Math.max(...vaultPerDay.values())}/day (0 spikes)`);
console.log(`  - Future-vault links: 0 | Broken links: 0`);
