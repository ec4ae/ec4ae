import { handle, requireUser, HttpError } from "@/lib/supabase/server";
import { scan } from "@/lib/server/frequency";

export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const { token } = await req.json();
  if (typeof token !== "string" || token.length > 100) throw new HttpError(400, "Invalid code");
  return scan(user.id, token);
});
