import { NextResponse } from "next/server"

// Simple in-memory storage for demo - replace with database in production
const leads: Map<string, any> = new Map()

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const leadId = Math.random().toString(36).substr(2, 9)
    const leadData = {
      ...body,
      id: leadId,
      createdAt: new Date().toISOString(),
    }

    // Store lead
    leads.set(leadId, leadData)

    // TODO: In production, save to database (Supabase, Neon, etc.)
    // TODO: Send to CRM system or email service
    // TODO: Trigger follow-up automation

    console.log("[v0] Lead submitted:", leadData)

    return NextResponse.json({ success: true, leadId, message: "Lead received successfully" }, { status: 201 })
  } catch (error) {
    console.error("[v0] Lead submission error:", error)
    return NextResponse.json({ error: "Failed to submit lead" }, { status: 500 })
  }
}

export async function GET() {
  // Endpoint to retrieve all leads (admin use only)
  const allLeads = Array.from(leads.values())
  return NextResponse.json({ leads: allLeads, count: allLeads.length })
}
