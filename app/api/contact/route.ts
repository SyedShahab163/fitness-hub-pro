import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import type { ApiResponse } from "@/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const res: ApiResponse = {
        success: false,
        error: "Please check the form for errors.",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      };
      return NextResponse.json(res, { status: 400 });
    }

    // Demo template: swap this with a database write (Prisma) and/or
    // an email provider (Resend, Nodemailer) call for production use.
    console.log("[contact] new inquiry:", parsed.data);

    const res: ApiResponse = { success: true, message: "Thanks! We'll get back to you within 24 hours." };
    return NextResponse.json(res, { status: 201 });
  } catch (err) {
    console.error("[contact] error:", err);
    const res: ApiResponse = { success: false, error: "Something went wrong. Please try again." };
    return NextResponse.json(res, { status: 500 });
  }
}
