import { NextRequest, NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      const res: ApiResponse = {
        success: false,
        error: "Enter a valid email address.",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
      return NextResponse.json(res, { status: 400 });
    }

    // Demo template: swap this with a database write and/or an email
    // marketing provider call (Mailchimp, Resend Audiences, etc.).
    console.log("[newsletter] new subscriber:", parsed.data.email);

    const res: ApiResponse = { success: true, message: "Welcome! You're on the list." };
    return NextResponse.json(res, { status: 201 });
  } catch (err) {
    console.error("[newsletter] error:", err);
    const res: ApiResponse = { success: false, error: "Something went wrong. Please try again." };
    return NextResponse.json(res, { status: 500 });
  }
}
