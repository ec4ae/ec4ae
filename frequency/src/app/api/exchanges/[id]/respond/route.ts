import { handle, requireUser } from "@/lib/supabase/server";
import { respond } from "@/lib/server/frequency";

export const POST = handle(async (req, { params }) => {
  const user = await requireUser(req);
  const { accept } = await req.json();
  return respond(user.id, (await params).id, accept === true);
});
