import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

/**
 * Client Supabase côté serveur (service role — jamais exposé au navigateur).
 * Retourne null tant que les credentials du client ne sont pas configurés
 * (SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY), pour que le site continue de
 * fonctionner sans base de données.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
