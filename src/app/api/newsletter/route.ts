import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload/client";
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

    const normalizedEmail = parsed.data.email.toLowerCase();
    const payload = await getPayloadClient();

    if (payload) {
      const existing = await payload.find({
        collection: "newsletter-subscribers",
        overrideAccess: true,
        where: { email: { equals: normalizedEmail } },
        limit: 1,
      });

      if (existing.docs[0]) {
        await payload.update({
          collection: "newsletter-subscribers",
          id: existing.docs[0].id,
          overrideAccess: true,
          data: {
            topic: parsed.data.topic,
            status: "active",
          },
        });

        return NextResponse.json(
          {
            ok: true,
            message:
              "You're already subscribed—your dispatch preferences are up to date.",
          },
          { status: 200 }
        );
      }

      await payload.create({
        collection: "newsletter-subscribers",
        overrideAccess: true,
        data: {
          email: normalizedEmail,
          topic: parsed.data.topic,
          status: "active",
        },
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Subscribed. Thank you for joining our editorial dispatch.",
      },
      { status: 200 }
    );
  } catch (err) {
    const isJsonSyntaxError = err instanceof SyntaxError;
    const message = isJsonSyntaxError
      ? "Unable to process subscription request."
      : err instanceof Error
        ? err.message
        : "Unable to save subscription right now.";
    return NextResponse.json(
      {
        ok: false,
        message,
      },
      { status: isJsonSyntaxError ? 400 : 500 }
    );
  }
}
