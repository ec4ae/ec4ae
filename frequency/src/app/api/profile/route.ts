import { handle, requireUser } from "@/lib/supabase/server";
import { getProfile, saveProfile } from "@/lib/server/frequency";

export const GET = handle(async (req) => getProfile((await requireUser(req)).id));
export const POST = handle(async (req) => saveProfile((await requireUser(req)).id, await req.json()));
