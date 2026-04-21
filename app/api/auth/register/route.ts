import { NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import User from "@/lib/models/User"
import bcrypt from "bcryptjs"
import { signToken } from "@/lib/jwt"

export async function POST(req: Request) {
  try {
    await dbConnect()
    const { email, password, role } = await req.json()

    // Check if user exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      role: role || "customer",
    })

    const token = signToken({ userId: user._id, role: user.role, email: user.email })

    return NextResponse.json({
      token,
      user: { id: user._id, email: user.email, role: user.role },
    })
  } catch (error: any) {
    console.error("Auth error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
