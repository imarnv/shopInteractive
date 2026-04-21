import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, isStudent, preferences, recommendedProducts } = body

    // TODO: Integrate with email service (SendGrid, Resend, AWS SES, etc.)
    // For now, we'll just log and validate

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 })
    }

    const emailContent = `
      <h2>Welcome to AI Configuration Advisor, ${name}!</h2>
      <p>Thank you for signing up. We've prepared recommendations based on your preferences:</p>
      
      <h3>Your Preferences:</h3>
      <ul>
        ${preferences.budget ? `<li>Budget: ${preferences.budget}</li>` : ""}
        ${preferences.ram ? `<li>RAM: ${preferences.ram}</li>` : ""}
        ${preferences.storage ? `<li>Storage: ${preferences.storage}</li>` : ""}
        ${preferences.usage ? `<li>Use Case: ${preferences.usage}</li>` : ""}
        ${preferences.display ? `<li>Display: ${preferences.display}</li>` : ""}
      </ul>
      
      <p>You can view your personalized recommendations by logging into your account.</p>
      <p>We'll be reaching out soon with special offers tailored to your needs!</p>
    `

    console.log("[v0] Email prepared for:", email)
    console.log("[v0] User info:", { name, phone, company, isStudent })

    return NextResponse.json({ success: true, message: "Email notification queued" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Email sending error:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
