import { LoginSchema } from "@/lib/validations/auth";
import { authService } from "@/services/auth.service";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const validatedData = LoginSchema.parse(body); // validate

    const { sessionId, expiresAt } = await authService.login(validatedData);
    const cookieStore = await cookies();

    cookieStore.set("session_id", sessionId, {
      httpOnly: true, // protect javascript (XSS attack)
      expires: expiresAt,
      path: "/",
    });
    return NextResponse.json(
      { success: true, message: "Logined Success" },
      { status: 200 },
    );
  } catch (error) {
    if (error.name === "ZodError" || error.format) {
      return NextResponse.json({ errors: error.format() }, { status: 400 });
    }
    return NextResponse.json(
      { message: error.message || "Internal Server Error" },
      { status: 500 },
    );
  }
}
