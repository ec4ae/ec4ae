import { handle, requireUser, HttpError } from "@/lib/supabase/server";
import { revealAction } from "@/lib/server/frequency";

const ACTIONS = ["save", "connect", "delete", "block", "report"] as const;

export const POST = handle(async (req, { params }) => {
  const user = await requireUser(req);
  const { action, reason } = await req.json();
  if (!ACTIONS.includes(action)) throw new HttpError(400, "Unknown action");
  return revealAction(user.id, (await params).id, action, typeof reason === "string" ? reason.slice(0, 500) : undefined);
});
