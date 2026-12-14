// Which backend the app uses.
//   - Leave both empty: the app runs in local mode (everything stays in this browser).
//   - Fill both in (Supabase → Project Settings → API Keys): friends can open your link anywhere.
//     Use the Project URL and the "publishable" key (sb_publishable_…) or the legacy "anon" key.
//
// The anon key is meant to be public: it can only call the functions in supabase/schema.sql,
// which check the rules themselves. NEVER paste the `service_role` key here or anywhere in the app.
export const SUPABASE_URL = 'https://hdmsiwviyzsjidbnesaq.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_kqX8oBLl9iYbYnVxNdQy6g_9WzA4dC5';
// Add ?demo to the page address to use the local demo mode instead (see src/store/index.js).
