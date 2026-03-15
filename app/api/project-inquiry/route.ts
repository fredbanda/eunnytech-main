import { NextResponse } from "next/server"
import { sql } from "@/lib/db"
import nodemailer from "nodemailer"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      name,
      email,
      phone,
      company,
      projectType,
      budget,
      timeline,
      description,
      services,
    } = body

    // Validate required fields
    if (!name || !email || !projectType || !budget || !timeline || !description || !services?.length) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const servicesString = services.join(", ")

    // Save to database
    await sql`
      INSERT INTO project_inquiries (name, email, phone, company, project_type, budget, timeline, description, services)
      VALUES (${name}, ${email}, ${phone || null}, ${company || null}, ${projectType}, ${budget}, ${timeline}, ${description}, ${servicesString})
    `

    // Send email notification
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port: parseInt(process.env.SMTP_PORT || "465"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@eunnytech.co.za",
      to: "info@eunny.co.za",
      cc: process.env.ADMIN_EMAIL,
      subject: `New Project Inquiry - ${projectType} - ${budget}`,
      html: `
        <h2>New Project Inquiry</h2>
        <h3>Contact Information</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Company:</strong> ${company || "Not provided"}</p>
        
        <h3>Project Details</h3>
        <p><strong>Project Type:</strong> ${projectType}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Timeline:</strong> ${timeline}</p>
        <p><strong>Services:</strong> ${servicesString}</p>
        
        <h3>Description</h3>
        <p>${description}</p>
      `,
    })

    // Send confirmation email to user
    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@eunnytech.co.za",
      to: email,
      subject: "Thank you for your project inquiry - EunnyTech",
      html: `
        <h2>Thank you for your interest, ${name}!</h2>
        <p>We've received your project inquiry and are excited to learn more about your needs.</p>
        <p>Our team will review your submission and reach out within 24-48 hours to schedule a discovery call.</p>
        
        <h3>Your Submission Summary:</h3>
        <p><strong>Project Type:</strong> ${projectType}</p>
        <p><strong>Budget Range:</strong> ${budget}</p>
        <p><strong>Timeline:</strong> ${timeline}</p>
        <p><strong>Services:</strong> ${servicesString}</p>
        
        <p>In the meantime, feel free to reach us on <a href="https://wa.me/27814402910">WhatsApp or call us on +27 81 440 2910.</a></p>
        <br>
        <p>Best regards,</p>
        <p>The EunnyTech Team</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Project inquiry error:", error)
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    )
  }
}
