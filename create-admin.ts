import dbConnect from "./lib/db"
import User from "./lib/models/User"
import bcrypt from "bcryptjs"

async function createAdmin() {
  try {
    await dbConnect()
    console.log("Connected to MongoDB")

    const email = "admin@mittal.com"
    const password = "adminpassword"
    
    // Check if admin exists
    const existingAdmin = await User.findOne({ email })
    if (existingAdmin) {
      console.log("Admin already exists")
      process.exit(0)
    }

    const hashedPassword = await bcrypt.hash(password, 12)
    await User.create({
      email,
      password: hashedPassword,
      role: "admin"
    })

    console.log("Admin user created successfully!")
    console.log("Email: " + email)
    console.log("Password: " + password)
    process.exit(0)
  } catch (error) {
    console.error("Error creating admin:", error)
    process.exit(1)
  }
}

createAdmin()
