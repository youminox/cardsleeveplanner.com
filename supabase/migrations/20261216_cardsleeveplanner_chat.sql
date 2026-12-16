-- CardSleevePlanner.com Live Chat & Affiliate Click Tracking Tables
-- Connected to charlielingan Supabase (ehwjvuhbimqakvzqbvvg)

CREATE TABLE IF NOT EXISTS public.cardsleeveplanner_chat_config (
  id TEXT PRIMARY KEY DEFAULT 'default',
  is_enabled BOOLEAN NOT NULL DEFAULT true,
  ai_model TEXT NOT NULL DEFAULT 'gpt-4o-mini',
  temperature NUMERIC(3,2) NOT NULL DEFAULT 0.45,
  max_messages_per_session INTEGER NOT NULL DEFAULT 25,
  daily_budget_usd NUMERIC(8,2) NOT NULL DEFAULT 5.00,
  welcome_message TEXT NOT NULL DEFAULT 'Hi! Tell me your card game, board game edition, or collection count—and I will recommend the exact millimeter sleeve fit, number of packs needed, and compatible binders or deck boxes.',
  custom_instructions TEXT NOT NULL DEFAULT 'You are the official English-language Sleeve Advisor for CardSleevePlanner.com (US market). Always respond in clear, helpful US English. Give exact card dimensions in millimeters (e.g., 63.5x88mm Standard TCG, 59x86mm Japanese Yu-Gi-Oh!, 54x80mm US Catan, 57.5x89mm Wingspan, 59x92mm Dominion, 44x68mm Mini Euro, 41x63mm Mini American), exact pack counts, and recommend real Amazon US brands and models (Dragon Shield Matte/Dual Matte, Ultimate Guard Katana/Boulder/Sidewinder, Ultra PRO Eclipse/35pt Toploaders/UV One-Touch, Gamegenic Bastion XL/Squire XL/Board Game Matte, Sleeve Kings 60-micron, KMC Perfect Size, Vault X Exo-Tec Zip Binders, TopDeck Toploader Binders, BCW Card Bins). Append ?tag=charlielingan-20 to any amazon.com link.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.cardsleeveplanner_chat_config (id, is_enabled, ai_model)
VALUES ('default', true, 'gpt-4o-mini')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.cardsleeveplanner_chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id TEXT NOT NULL,
  page_url TEXT,
  first_user_message TEXT,
  last_user_message TEXT,
  messages_count INTEGER NOT NULL DEFAULT 0,
  total_tokens INTEGER NOT NULL DEFAULT 0,
  estimated_cost_usd NUMERIC(10,6) NOT NULL DEFAULT 0,
  model_used TEXT NOT NULL DEFAULT 'gpt-4o-mini',
  clicks_count INTEGER NOT NULL DEFAULT 0,
  clicked_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_message_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cardsleeveplanner_chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES public.cardsleeveplanner_chat_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  model TEXT,
  prompt_tokens INTEGER DEFAULT 0,
  completion_tokens INTEGER DEFAULT 0,
  cost_usd NUMERIC(10,6) DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cardsleeveplanner_chat_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES public.cardsleeveplanner_chat_sessions(id) ON DELETE SET NULL,
  visitor_id TEXT NOT NULL DEFAULT 'anon',
  product_name TEXT,
  amazon_url TEXT NOT NULL,
  page_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_csp_sessions_last_msg ON public.cardsleeveplanner_chat_sessions(last_message_at DESC);
CREATE INDEX IF NOT EXISTS idx_csp_messages_session ON public.cardsleeveplanner_chat_messages(session_id, created_at ASC);
