import { timingSafeEqual } from "node:crypto";
import { env } from "@/lib/env";
import { purgeExpired } from "@/lib/retention";

export const dynamic = "force-dynamic";

function authorised(header: string | null) {
  const expected = Buffer.from(`Bearer ${env().CRON_SECRET}`);
  const given = Buffer.from(header ?? "");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Retention job. Schedule daily: Vercel Cron, systemd timer, or `npm run purge`. */
export async function POST(request: Request) {
  if (!authorised(request.headers.get("authorization"))) return new Response(null, { status: 401 });
  return Response.json(await purgeExpired());
}

export const GET = POST; // Vercel Cron issues GET
