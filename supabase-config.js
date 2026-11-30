
/* =========================================
   MATARIA MARKET
   SUPABASE CONNECTION
========================================= */

const SUPABASE_URL =
  "https://stzfcqwmgtrstmrqpqhe.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_yw2baNUOBpqws284lwSiBw_8EZv1LuV";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
