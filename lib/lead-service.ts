// Lead generation and email notification service

export interface LeadData {
  id?: string
  name: string
  email: string
  phone?: string
  company?: string
  isStudent: boolean
  preferences: Record<string, string>
  recommendedProducts?: string[]
  createdAt?: string
  source: "signup" | "shopping"
}

export async function submitLead(leadData: LeadData) {
  try {
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadData),
    })

    if (!response.ok) {
      throw new Error("Failed to submit lead")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Lead submission error:", error)
    throw error
  }
}

export async function sendLeadEmail(leadData: LeadData) {
  try {
    const response = await fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadData),
    })

    if (!response.ok) {
      throw new Error("Failed to send email")
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] Email sending error:", error)
    throw error
  }
}
