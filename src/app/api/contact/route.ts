import { NextResponse } from "next/server";
import { getPayloadClient } from "@/lib/payload/client";
import { contactFormSchema } from "@/lib/validation/contact";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message:
            parsed.error.issues[0]?.message ?? "Invalid inquiry submission.",
        },
        { status: 400 }
      );
    }

    const payload = await getPayloadClient();
    if (payload) {
      await payload.create({
        collection: "contact-inquiries",
        overrideAccess: true,
        data: {
          name: parsed.data.name,
          email: parsed.data.email,
          company: parsed.data.company ?? "",
          inquiryType: parsed.data.inquiryType,
          message: parsed.data.message,
          status: "new",
        },
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${parsed.data.name}. Your inquiry has been saved and received.`,
      },
      { status: 200 }
    );
  } catch (err) {
    const isJsonSyntaxError = err instanceof SyntaxError;
    const message = isJsonSyntaxError
      ? "Unable to process request payload."
      : err instanceof Error
        ? err.message
        : "Unable to save contact inquiry.";
    return NextResponse.json(
      {
        ok: false,
        message,
      },
      { status: isJsonSyntaxError ? 400 : 500 }
    );
  }
}
