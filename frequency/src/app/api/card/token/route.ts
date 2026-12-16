import { handle, requireUser } from "@/lib/supabase/server";
import { issueCardToken } from "@/lib/server/frequency";

export const POST = handle(async (req) => issueCardToken((await requireUser(req)).id));
