#!/usr/bin/env node
/**
 * Automated Photorealistic Image Pipeline (< 100 KB WebP) for CardSleevePlanner.com
 * STRICT RULES:
 * 1. HARD PROJECT-WIDE CAP = 20 images total (blocks any API call once 20 images exist).
 * 2. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 3. Uses OpenAI `model: "gpt-image-2.5-flare"`, `quality: "low"`, `output_format: "webp"` via charlielingan Supabase Edge Function.
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 960x600 (or scaled down).
 * 5. Enforces zero visual similarity via data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug best-mtg-card-sleeves
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/cardsleeveplanner-images";
const TOKEN = "csp-img-2026";
const MAX_TOTAL_IMAGES = 20; // STRICT NON-NEGOTIABLE CAP
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling (< 100 KB)

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level tabletop angle across a sunlit gaming desk",
  "50mm shallow depth-of-field close-up highlighting crisp sleeve welds and matte texture",
  "three-quarter editorial studio perspective showing organized card stacks and archival cases",
  "clean overhead flat-lay framing emphasizing millimeter fit and modular tray symmetry",
  "low-angle tabletop shot showing rigid deck boxes, binder spines, and neat storage bays",
  "40mm candid collector desk view beside a stitched neoprene playmat and brass calipers",
  "diagonal macro angle focusing on crystal-clear polypropylene clarity and beveled edges",
  "symmetrical eye-level cabinet view showcasing upright protected card displays",
];

const LIGHTINGS = [
  "soft diffused morning window daylight across natural oak wood grain",
  "balanced neutral 5000K overhead studio softbox illumination with zero plastic glare",
  "warm late-afternoon golden window light casting gentle crisp shadows",
  "clean overcast north-facing daylight highlighting subtle matte micro-textures",
  "warm 3200K desk lamp accent glow against dark slate and cobalt accessories",
  "bright crisp tabletop skylight illumination revealing true acrylic transparency",
];

const SETTINGS = [
  "warm American walnut hobby desk in a bright home game room",
  "matte dark charcoal neoprene gaming mat on a solid birch tabletop",
  "clean minimalist collector study with white oak shelving and neutral plaster walls",
  "organized tabletop board-game dining table with pale linen backdrop",
  "modern collector workstation with brushed aluminum ruler and archival storage shelves",
  "bright residential library nook with warm wood cabinetry and subtle foliage",
];

const PALETTES = [
  "deep cobalt blue, matte obsidian black, warm walnut wood, crisp white card edges",
  "emerald forest matte, crystal-clear acrylic, pale birch surface, subtle gunmetal",
  "crimson ruby sleeves, brushed charcoal aluminum, soft alabaster backdrop, warm oak",
  "midnight navy leatherette, silver zipper hardware, ice-blue foil glint, light stone",
  "amber gold and slate gray deck boxes, translucent archival polypropylene, warm oak",
  "crisp pearl white dividers, matte sapphire protectors, muted sage tabletop felt",
];

const ACTIONS = [
  "fanned cleanly across a dark stitched neoprene mat showing uniform corner precision",
  "stacked neatly beside an open rigid deck box ready for tournament play",
  "arranged inside open side-loading binder pages with crisp black archival backing",
  "lined up in precision rows inside a modular storage vault with readable divider tabs",
  "paired beside metal millimeter calipers demonstrating exact clearance and flat stack height",
  "displayed upright at a clean viewing angle inside an open dust-free collector case",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function pickUniqueCombo(item, usedList) {
  const usedSigs = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 400; offset++) {
    const idx = item.id * 7 + offset * 11;
    const c = idx % CAMERA_ANGLES.length;
    const l = (idx + 2) % LIGHTINGS.length;
    const s = (idx + 3) % SETTINGS.length;
    const p = (idx + 5) % PALETTES.length;
    const a = (idx + 1) % ACTIONS.length;
    const signature = `${c}|${l}|${s}|${p}|${a}`;
    if (!usedSigs.has(signature)) {
      return {
        cameraAngle: CAMERA_ANGLES[c],
        lighting: LIGHTINGS[l],
        setting: SETTINGS[s],
        palette: PALETTES[p],
        action: ACTIONS[a],
        signature,
      };
    }
  }
  return {
    cameraAngle: CAMERA_ANGLES[item.id % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[item.id % LIGHTINGS.length],
    setting: SETTINGS[item.id % SETTINGS.length],
    palette: PALETTES[item.id % PALETTES.length],
    action: ACTIONS[item.id % ACTIONS.length],
    signature: `fallback-${item.id}-${item.slug}`,
  };
}

async function compressUnder100KB(rawBuffer, outPath) {
  const widths = [960, 880, 800, 720];
  const qualities = [76, 68, 60, 52, 44, 36, 30];

  for (const w of widths) {
    const h = Math.round((w * 5) / 8); // 16:10 editorial aspect ratio (960x600)
    for (const q of qualities) {
      const buf = await sharp(rawBuffer)
        .resize(w, h, { fit: "cover", position: "centre" })
        .webp({ quality: q, effort: 5 })
        .toBuffer();
      if (buf.length < MAX_BYTES) {
        fs.writeFileSync(outPath, buf);
        return { bytes: buf.length, width: w, height: h, quality: q };
      }
    }
  }
  const fallback = await sharp(rawBuffer)
    .resize(640, 400, { fit: "cover" })
    .webp({ quality: 25, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, fallback);
  return { bytes: fallback.length, width: 640, height: 400, quality: 25 };
}

export async function generateImageForItem(item) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Refusing image generation for non-flagship item "${item.slug}" (type=${item.type}, requiresImage=${item.requiresImage})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  const usedList = loadUsedPrompts();

  // Resumable skip if valid file already exists
  if (fs.existsSync(outPath)) {
    const existingBytes = fs.statSync(outPath).size;
    if (existingBytes > 2048 && existingBytes < MAX_BYTES) {
      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: existingBytes,
        skipped: true,
      };
    }
  }

  // HARD PROJECT-WIDE SAFETY CAP CHECK
  const currentCount = countExistingImages();
  if (currentCount >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD IMAGE CAP REACHED (${currentCount}/${MAX_TOTAL_IMAGES}). Refusing any additional OpenAI API calls.`
    );
  }

  const combo = pickUniqueCombo(item, usedList);
  const subject = item.uniqueVisualBrief || item.title;
  const prompt = `${subject}, ${combo.action}, set on a ${combo.setting}. Camera: ${combo.cameraAngle}. Lighting: ${combo.lighting}. Color palette: ${combo.palette}. Strictly no readable brand logos or garbled text on cards or boxes.`;

  let lastErr = null;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-csp-token": TOKEN,
        },
        body: JSON.stringify({ slug: item.slug, prompt }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.b64_json) {
        throw new Error(`HTTP ${res.status}: ${data.error || "Missing b64_json"}`);
      }

      const rawBuf = Buffer.from(data.b64_json, "base64");
      const meta = await compressUnder100KB(rawBuf, outPath);
      if (meta.bytes >= MAX_BYTES) {
        throw new Error(`Compressed image still >= 100 KB (${meta.bytes} bytes)`);
      }

      usedList.push({
        id: item.id,
        slug: item.slug,
        subject,
        action: combo.action,
        setting: combo.setting,
        lighting: combo.lighting,
        palette: combo.palette,
        cameraAngle: combo.cameraAngle,
        signature: combo.signature,
        bytes: meta.bytes,
        width: meta.width,
        height: meta.height,
        createdAt: new Date().toISOString(),
      });
      saveUsedPrompts(usedList);

      return {
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: meta.bytes,
        skipped: false,
      };
    } catch (err) {
      lastErr = err;
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
    }
  }
  throw lastErr;
}

// CLI entrypoint
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  if (!fs.existsSync(PLAN_PATH)) {
    console.error("Missing data/seo-plan.json");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const slugIdx = args.indexOf("--slug");

  if (slugIdx !== -1) {
    const slug = args[slugIdx + 1];
    const item = plan.find((p) => p.slug === slug);
    if (!item) {
      console.error(`Slug not found in data/seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const res = await generateImageForItem(item);
    console.log(JSON.stringify(res));
  } else if (args.includes("--all-required")) {
    const required = plan.filter((p) => p.requiresImage === true);
    if (required.length > MAX_TOTAL_IMAGES) {
      console.error(`Plan has ${required.length} requiresImage items, exceeding hard cap ${MAX_TOTAL_IMAGES}`);
      process.exit(1);
    }
    for (const item of required) {
      const res = await generateImageForItem(item);
      console.log(`[${item.id}] ${item.slug}: ${res.bytes} bytes (skipped=${res.skipped})`);
    }
  } else {
    console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
  }
}
