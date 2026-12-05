import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators/contact";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "invalid_input", details: result.error.issues },
        { status: 400 }
      );
    }

    // No mail provider or database is configured in this repository yet.
    return NextResponse.json(
      {
        error: "not_configured",
        message: "Nothing was sent: form delivery is not connected yet. Email ecell@gla.ac.in directly.",
      },
      { status: 501 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
