// Edge Function for live class payments. Secrets to set: SITE_URL, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET.
import { make } from './core.js'
const env = (k: string) => Deno.env.get(k) ?? ''
const url = env('SUPABASE_URL'), keys = JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}')
const key: string = keys.default ?? env('SUPABASE_SERVICE_ROLE_KEY')
// New style keys go in the apikey header only; the older key is a token and goes in both
const head = { apikey: key, ...(key.startsWith('ey') ? { authorization: 'Bearer ' + key } : {}), 'content-type': 'application/json' }
Deno.serve(make({
  site: env('SITE_URL'), stripeKey: env('STRIPE_SECRET_KEY'), hook: env('STRIPE_WEBHOOK_SECRET'),
  async rpc(name: string, args: object) {
    const r = await fetch(`${url}/rest/v1/rpc/${name}`, { method: 'POST', headers: head, body: JSON.stringify(args) })
    const j = r.status === 204 ? null : await r.json()
    if (!r.ok) throw Object.assign(new Error(j?.message), j?.code === 'P0001' ? { say: j.message } : {})
    return j
  },
  async userOf(token: string) {
    if (!token) return null
    const r = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, authorization: 'Bearer ' + token } })
    return r.ok ? (await r.json()).id : null
  },
}))
