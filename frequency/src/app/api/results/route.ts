import { handle, requireUser } from "@/lib/supabase/server";
import { listSaved } from "@/lib/server/frequency";

export const GET = handle(async (req) => listSaved((await requireUser(req)).id));
