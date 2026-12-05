import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

function verifySecret(headerSecret: string | null, expected: string): boolean {
  if (!headerSecret || !expected) return false;
  const a = Buffer.from(headerSecret);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const configuredSecret = process.env.REVALIDATE_SECRET?.trim() ?? "";
  if (!configuredSecret) {
    return NextResponse.json(
      { ok: false, message: "REVALIDATE_SECRET is not configured." },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  const bearer = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;
  const headerToken =
    request.headers.get("x-revalidate-secret")?.trim() ?? bearer;

  if (!verifySecret(headerToken, configuredSecret)) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized revalidation request." },
      { status: 401 }
    );
  }

  revalidateTag("payload:posts", { expire: 0 });
  revalidateTag("payload:categories", { expire: 0 });
  revalidateTag("payload:works", { expire: 0 });
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/work");
  revalidatePath("/sitemap.xml");
  revalidatePath("/feed.xml");

  return NextResponse.json({
    ok: true,
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
