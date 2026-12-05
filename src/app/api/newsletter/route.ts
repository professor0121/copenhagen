import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validation/newsletter";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message:
            parsed.error.issues[0]?.message ?? "Please provide a valid email.",
        },
        { status: 400 }
      );
    }

    // Starter handler validates subscriber input.
    // Connect your ESP (Resend, ConvertKit, Beehiiv) here before production launch.
    return NextResponse.json(
      {
        ok: true,
        message: "Subscribed. Thank you for joining our editorial dispatch.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process subscription request.",
      },
      { status: 400 }
    );
  }
}
