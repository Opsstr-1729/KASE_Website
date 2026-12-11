'use client';
import { createClient } from '@supabase/supabase-js';

let client;
/** Browser Supabase client (publishable key). Only used to submit the Partner Us form. */
export function browserSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  client ||= createClient(url, key, { auth: { persistSession: false } });
  return client;
}
