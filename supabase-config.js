const SUPABASE_URL = "https://jjajicxkyvxvbljhvyxz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_VY-ccX4YlEv1ly5VXl_rvQ_kbfhIQHS";

const isConfigured =
  SUPABASE_URL.startsWith("https://") &&
  SUPABASE_ANON_KEY.length > 20;

const sb = isConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;