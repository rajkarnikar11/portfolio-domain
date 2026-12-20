import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/** Called by the Sanity publish webhook: POST /api/revalidate?secret=... */
export async function POST(req: Request) {
  const secret = new URL(req.url).searchParams.get("secret");
  if (!process.env.SANITY_REVALIDATE_SECRET || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }
  revalidateTag("site", "max");
  revalidatePath("/");
  return NextResponse.json({ revalidated: true });
}
