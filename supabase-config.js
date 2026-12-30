import { createClient } from
'https://esm.sh/@supabase/supabase-js@2.121.0';

const SUPABASE_URL =
'https://YOUR_PROJECT_ID.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
'YOUR_SUPABASE_PUBLISHABLE_KEY';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);
