import User from "@/models/User";
import connectDB from "@/db/connectDb";
import { NextResponse} from "next/server";

export async function POST(req) {
  await connectDB();
  const { email, item } = await req.json();

  // Find existing cart or create new one
  let users = await User.findOne({ email });

  if (!users) {
    users = new User({ email, items: [item] });
  } else {
    users.cartItems.push(item);
  }

  await users.save();
  return NextResponse.json({ success: true, users });
}
export async function GET(req) {
  try {
    await connectDB();

    // Extract query params (username=email)
    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");

    if (!username) {
      return NextResponse.json(
        { success: false, message: "Username is required" },
        { status: 400 }
      );
    }

    // Find the user by email/username
    const user = await User.findOne({ email: username });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Return the cartItems array
    return NextResponse.json({
      success: true,
      cartItems: user.cartItems || [],
    });
  } catch (err) {
    console.error("GET /api/cart error:", err);
    return NextResponse.json(
      { success: false, message: "Server error", error: err.message },
      { status: 500 }
    );
  }
}



// export async function DELETE(req) {
//   await connectDB();
//   try {
//     const { searchParams } = new URL(req.url);
//     const email = searchParams.get("username");
//     const id = searchParams.get("id");

//     if (!email || !id) {
//       return NextResponse.json({ success: false, message: "Email and productId required" }, { status: 400 });
//     }

//     const user = await User.findOneAndUpdate(
//       { email},
//       { $pull: { cart: { id } } },
//       { new: true }
//     );

//     if (!user) {
//       return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });
//     }

//     return NextResponse.json({ success: true, cart: user.cart });
//   } catch (err) {
//     return NextResponse.json({ success: false, message: err.message }, { status: 500 });
//   }
// }