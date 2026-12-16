import { handle, requireUser } from "@/lib/supabase/server";
import { blockFromExchange } from "@/lib/server/frequency";

export const POST = handle(async (req, { params }) => blockFromExchange((await requireUser(req)).id, (await params).id));
