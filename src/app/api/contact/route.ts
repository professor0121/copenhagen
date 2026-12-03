import { NextResponse } from "next/server";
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

    // Starter implementation validates and acknowledges the inquiry.
    // Integrate your transactional email provider or webhook here before production launch.
    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${parsed.data.name}. Your inquiry has been validated and received.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process request payload.",
      },
      { status: 400 }
    );
  }
}

