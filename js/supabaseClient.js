import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://fgxhodoxndzfoczrxskz.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZneGhvZG94bmR6Zm9jenJ4c2t6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0NTE2NDcsImV4cCI6MjA5MTAyNzY0N30.c1wYr_PBRNoR6rFLX6UhdD-UQuzkJJUM8EXPKnBeqPg";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});