import { NextResponse } from "next/server";
import dbConnect from "@/utils/dbConnect";
import User from "@/app/models/user";
import bcrypt from "bcrypt";

export async function POST(req) {
  await dbConnect();

  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await new User({
      name,
      email,
      password: hashedPassword,
    }).save();

    return NextResponse.json({ message: "User created", user }, { status: 201 });
  } catch (error) {
    console.error("Error in register route:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
