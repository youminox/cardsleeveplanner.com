import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY") || "";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") || "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

function calculateCostUsd(model: string, promptTokens: number, completionTokens: number): number {
  if (model.includes("mini")) {
    return Number((promptTokens * 0.00000015 + completionTokens * 0.0000006).toFixed(6));
  }
  return Number((promptTokens * 0.0000025 + completionTokens * 0.00001).toFixed(6));
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { data: configRow } = await supabase
      .from("cardsleeveplanner_chat_config")
      .select("*")
      .eq("id", "default")
      .maybeSingle();

    const config = configRow || {
      is_enabled: true,
      ai_model: "gpt-4o-mini",
      temperature: 0.45,
      max_messages_per_session: 25,
      daily_budget_usd: 5.0,
      welcome_message:
        "Hi! Tell me your card game, board game edition, or collection count—and I will recommend the exact millimeter sleeve fit, number of packs needed, and compatible binders or deck boxes.",
      custom_instructions:
        "You are the English-language Sleeve Advisor for CardSleevePlanner.com. Give accurate card sleeve millimeter sizes, pack counts, and recommend real Amazon models (Dragon Shield, Ultimate Guard, Ultra PRO, Gamegenic, Sleeve Kings, KMC, Vault X, TopDeck, BCW) using tag=charlielingan-20.",
    };

    if (req.method === "GET") {
      return new Response(
        JSON.stringify({
          config: {
            is_enabled: config.is_enabled,
            welcome_message: config.welcome_message,
            ai_model: config.ai_model,
          },
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json().catch(() => ({}));
    const visitorId = String(body.visitor_id || "anon").slice(0, 80);
    const pageUrl = body.page_url ? String(body.page_url).slice(0, 400) : null;
    const message = String(body.message || "").trim().slice(0, 1500);
    let sessionId: string | null = body.session_id ? String(body.session_id) : null;

    if (!message) {
      return new Response(JSON.stringify({ error: "Empty message" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Create or fetch session
    if (!sessionId) {
      const { data: created } = await supabase
        .from("cardsleeveplanner_chat_sessions")
        .insert({
          visitor_id: visitorId,
          page_url: pageUrl,
          first_user_message: message,
          last_user_message: message,
          messages_count: 1,
          model_used: config.ai_model || "gpt-4o-mini",
        })
        .select("id")
        .single();
      sessionId = created?.id || null;
    }

    // Admin direct reply passthrough
    if (message.startsWith("[Admin Note]") && sessionId) {
      const cleanAdmin = message.replace("[Admin Note]", "").trim();
      await supabase.from("cardsleeveplanner_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: cleanAdmin,
        model: "admin",
        cost_usd: 0,
      });
      return new Response(
        JSON.stringify({ session_id: sessionId, reply: cleanAdmin }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (sessionId) {
      await supabase.from("cardsleeveplanner_chat_messages").insert({
        session_id: sessionId,
        role: "user",
        content: message,
        model: null,
        cost_usd: 0,
      });
    }

    if (!config.is_enabled) {
      return new Response(
        JSON.stringify({
          session_id: sessionId,
          reply:
            "Our live Sleeve Advisor is temporarily paused. Please use our interactive Card Sleeve Planner tool at cardsleeveplanner.com/calculator/ for exact millimeter specs and pack totals.",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Fetch short conversation history
    let history: { role: string; content: string }[] = [];
    if (sessionId) {
      const { data: rows } = await supabase
        .from("cardsleeveplanner_chat_messages")
        .select("role, content")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true })
        .limit(12);
      if (rows) history = rows;
    }

    const model = config.ai_model || "gpt-4o-mini";
    const systemPrompt = `${config.custom_instructions}
Always reply in crisp, natural US English (never Spanish unless explicitly asked). Keep answers concise, practical, and specific with exact millimeter dimensions, micron counts, pack totals, and real Amazon product names.`;

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        temperature: Number(config.temperature ?? 0.45),
        max_tokens: 450,
        messages: [
          { role: "system", content: systemPrompt },
          ...(history.length > 0 ? history : [{ role: "user", content: message }]),
        ],
      }),
    });

    const aiJson = await aiRes.json().catch(() => ({}));
    const reply =
      aiJson?.choices?.[0]?.message?.content?.trim() ||
      "For exact millimeter sleeves and pack math, select your game inside the CardSleevePlanner.com calculator above.";

    const promptTokens = Number(aiJson?.usage?.prompt_tokens || 0);
    const completionTokens = Number(aiJson?.usage?.completion_tokens || 0);
    const costUsd = calculateCostUsd(model, promptTokens, completionTokens);

    if (sessionId) {
      await supabase.from("cardsleeveplanner_chat_messages").insert({
        session_id: sessionId,
        role: "assistant",
        content: reply,
        model,
        prompt_tokens: promptTokens,
        completion_tokens: completionTokens,
        cost_usd: costUsd,
      });

      const { data: sess } = await supabase
        .from("cardsleeveplanner_chat_sessions")
        .select("messages_count, total_tokens, estimated_cost_usd")
        .eq("id", sessionId)
        .maybeSingle();

      await supabase
        .from("cardsleeveplanner_chat_sessions")
        .update({
          last_user_message: message,
          messages_count: (sess?.messages_count || 0) + 2,
          total_tokens: (sess?.total_tokens || 0) + promptTokens + completionTokens,
          estimated_cost_usd: Number(sess?.estimated_cost_usd || 0) + costUsd,
          last_message_at: new Date().toISOString(),
        })
        .eq("id", sessionId);
    }

    return new Response(
      JSON.stringify({
        session_id: sessionId,
        reply,
        suggested_options: [
          "Calculate packs for my board game expansions",
          "Best double-sleeve setup for MTG Commander",
          "Best ringless zippered binder for Pokémon cards",
        ],
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: String(err) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
