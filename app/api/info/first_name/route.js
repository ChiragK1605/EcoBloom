import {User} from "@/models/User";
import connectDB from "@/db/connectDb";
import { Response,NextResponse } from "next/server";

export async function POST(req) {
  await connectDB();
  const { email, item } = await req.json();

  // Find existing cart or create new one
  let users = await User.findOne({ email });

  if (!users) {
    users = new User({ email, first_name:item });
  } else {
    users.first_name = item;
  }

  await users.save();
  return NextResponse.json({ success: true, users });
}
export async function GET(req) {
  await connectDB();

  try {
    // Get email from query params (example: /api/info/first_name?email=test@gmail.com)
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("username");

    if (!email) {
      return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 });
    }

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, first_name: user.first_name });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}