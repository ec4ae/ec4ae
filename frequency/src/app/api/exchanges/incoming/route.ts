import { handle, requireUser } from "@/lib/supabase/server";
import { incoming } from "@/lib/server/frequency";

export const GET = handle(async (req) => incoming((await requireUser(req)).id));
