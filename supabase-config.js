import { createClient } from
'https://esm.sh/@supabase/supabase-js@2.121.0';

const SUPABASE_URL =
'https://emqeiptftaprfyzvesyr.supabase.co';

const SUPABASE_PUBLISHABLE_KEY =
'sb_publishable_HswXira6y9F6R-0u3fYggw_C-uMu4l7';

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
