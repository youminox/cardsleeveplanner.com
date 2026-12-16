import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const SITE_SOURCE = "cardsleeveplanner.com";
const MAX_IMAGES = 20;
const MODEL = "gpt-image-2.5-flare";
const EXPECTED_TOKEN = "csp-img-2026";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-csp-token",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const STYLE =
  "Ultra-realistic editorial tabletop product photograph shot on a full-frame 50mm DSLR lens, crisp optical detail, authentic trading card sleeves, zippered collector binders, matte deck boxes, rigid toploaders, stitched neoprene playmats, or UV acrylic displays on a warm hobby desk. Strictly no readable text, no letters, no numbers, no brand logos, no distorted text, no watermarks, and no artificial AI gloss.";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ ok: false, error: "Method not allowed" }, 405);

  try {
    if ((req.headers.get("x-csp-token") || "") !== EXPECTED_TOKEN) {
      return json({ ok: false, error: "Unauthorized" }, 401);
    }

    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    if (!openaiKey) throw new Error("OPENAI_API_KEY not set");

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { slug, prompt } = await req.json();
    if (!slug || !prompt || !/^[a-z0-9-]+$/.test(slug)) {
      return json({ ok: false, error: "Valid slug (a-z0-9-) and prompt required" }, 400);
    }

    // Server-side hard cap check against token_usage
    const { data: used } = await supabase
      .from("token_usage")
      .select("slug")
      .eq("source", SITE_SOURCE)
      .eq("content_type", "ai_image");

    const usedCount = (used || []).length;
    if (usedCount >= MAX_IMAGES) {
      return json(
        { ok: false, error: `cap_reached: ${MAX_IMAGES} images already generated for ${SITE_SOURCE}` },
        429
      );
    }

    const r = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: `${prompt}. ${STYLE}`,
        size: "1536x1024",
        quality: "low",
        output_format: "webp",
        n: 1,
      }),
    });

    const j = await r.json().catch(() => ({}));
    const b64 = j?.data?.[0]?.b64_json;
    if (!b64) {
      return json({ ok: false, error: j?.error?.message || `HTTP ${r.status}`, model: MODEL }, 502);
    }

    await supabase.from("token_usage").insert({
      source: SITE_SOURCE,
      content_type: "ai_image",
      model: MODEL,
      prompt_tokens: 0,
      completion_tokens: 0,
      total_tokens: 0,
      images_generated: 1,
      estimated_cost_usd: 0.011,
      slug,
    });

    return json({ ok: true, b64_json: b64, model: MODEL, used: usedCount + 1, max: MAX_IMAGES });
  } catch (e) {
    return json({ ok: false, error: String((e as Error).message || e) }, 500);
  }
});
