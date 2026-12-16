import { handle, requireUser } from "@/lib/supabase/server";
import { getCardToken } from "@/lib/server/frequency";

/** GET: your permanent card code. POST {"reset": true}: replace it (old QR codes stop working). */
export const GET = handle(async (req) => getCardToken((await requireUser(req)).id));
export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const body = await req.json().catch(() => ({}));
  return getCardToken(user.id, body?.reset === true);
});
