import { getAnnouncements } from "@/lib/data/announcements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getAnnouncements(), {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
