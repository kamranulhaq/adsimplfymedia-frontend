import { revalidateTag } from "next/cache";

/** Called by the backend after each admin save: drops cached content so the next visit is fresh. */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const auth = request.headers.get("authorization") ?? "";
  if (!secret || auth !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag("content", { expire: 0 });
  return Response.json({ ok: true, now: Date.now() });
}
