"use client";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

export function supabaseBrowser(): SupabaseClient {
  if (!client) {
    client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

/** Everyone gets a session immediately (anonymous), so a first-time scanner can be tracked
 *  through sign-up without typing anything. Upgrade to email/phone/Apple later. */
export async function ensureSession() {
  const sb = supabaseBrowser();
  const { data } = await sb.auth.getSession();
  if (data.session) return data.session;
  const { data: anon, error } = await sb.auth.signInAnonymously();
  if (error) throw error;
  return anon.session!;
}

/** fetch() to our API routes with the user's access token. */
export async function api<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const session = await ensureSession();
  const res = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", authorization: `Bearer ${session.access_token}`, ...(init.headers ?? {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(body.error ?? `Request failed (${res.status})`, res.status, body.code);
  return body as T;
}

export class ApiError extends Error {
  constructor(message: string, public status: number, public code?: string) { super(message); }
}
