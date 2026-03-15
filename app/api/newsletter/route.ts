import { NextResponse } from "next/server"
import { sql } from "@/lib/db"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email } = body

    // Validate email
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      )
    }

    // Check if already subscribed
    const existing = await sql`
      SELECT id FROM newsletter_subscribers WHERE email = ${email}
    `

    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Email already subscribed" },
        { status: 400 }
      )
    }

    // Save to database
    await sql`
      INSERT INTO newsletter_subscribers (email)
      VALUES (${email})
    `

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Newsletter subscription error:", error)
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    )
  }
}
