// Which backend the app uses.
//   - Leave both empty: the app runs in local mode (everything stays in this browser).
//   - Fill both in (Supabase → Project Settings → API): friends can open your link anywhere.
//
// The anon key is meant to be public: it can only call the functions in supabase/schema.sql,
// which check the rules themselves. NEVER paste the `service_role` key here or anywhere in the app.
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';
