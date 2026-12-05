import { NextResponse } from "next/server";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = newsletterSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 });
    }

    // No newsletter list service or database is configured in this repository yet.
    return NextResponse.json(
      {
        error: "not_configured",
        message: "Nothing was sent: newsletter delivery is not connected yet.",
      },
      { status: 501 }
    );
  } catch (error) {
    console.error("Newsletter API Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
