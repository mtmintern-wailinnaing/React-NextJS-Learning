import { RegisterSchema } from "@/lib/validations/auth";
import { authService } from "@/services/auth.service";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const validatedData = RegisterSchema.parse(body); // validate
    const userId = await authService.register(validatedData);

    return NextResponse.json(
      { message: "User registered successfully", userId },
      { status: 201 },
    );
  } catch (error) {
    if (error.name === "ZodError" || error.format) {
      return NextResponse.json({ errors: error.format() }, { status: 400 });
    }

    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
