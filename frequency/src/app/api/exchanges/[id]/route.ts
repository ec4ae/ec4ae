import { handle, requireUser } from "@/lib/supabase/server";
import { getExchange } from "@/lib/server/frequency";

export const GET = handle(async (req, { params }) => getExchange((await requireUser(req)).id, (await params).id));
