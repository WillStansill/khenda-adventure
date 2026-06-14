import { NextResponse } from "next/server"
import { Resend } from "resend"

export const runtime = "nodejs"

type InquiryPayload = {
  name?: string
  email?: string
  whatsapp?: string
  tripSlug?: string
  tripName?: string
  preferredDate?: string
  groupSize?: string
  message?: string
}

function escapeHtml(str = ""): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.INQUIRY_TO_EMAIL || "khendaadventure@gmail.com"
  const from = process.env.INQUIRY_FROM_EMAIL || "Khenda Adventures <onboarding@resend.dev>"

  if (!apiKey) {
    return NextResponse.json(
      { error: "Email service not configured. See SETUP.md (RESEND_API_KEY)." },
      { status: 500 }
    )
  }

  let body: InquiryPayload
  try {
    body = (await req.json()) as InquiryPayload
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const { name, email, whatsapp, tripName, preferredDate, groupSize, message } = body
  if (!name || !email) {
    return NextResponse.json({ error: "Name and email are required" }, { status: 400 })
  }

  const resend = new Resend(apiKey)

  const textBody = [
    `New booking inquiry from ${name}`,
    ``,
    `Name: ${name}`,
    `Email: ${email}`,
    whatsapp ? `WhatsApp: ${whatsapp}` : "",
    tripName ? `Trip: ${tripName}` : "",
    preferredDate ? `Preferred Date: ${preferredDate}` : "",
    groupSize ? `Group Size: ${groupSize}` : "",
    message ? `` : "",
    message ? `Message:\n${message}` : "",
  ]
    .filter(Boolean)
    .join("\n")

  const htmlBody = `
    <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#f9f5f1;border-radius:12px">
      <h2 style="color:#3d5c3d;margin:0 0 16px">New Booking Inquiry</h2>
      <p style="color:#5d4230;margin:0 0 16px">
        You have a new inquiry from <strong>${escapeHtml(name)}</strong>.
      </p>
      <table style="width:100%;border-collapse:collapse;background:#fff;border-radius:8px;overflow:hidden">
        <tr><td style="padding:10px 14px;color:#8c6545;border-bottom:1px solid #f0e9e0;width:40%">Name</td><td style="padding:10px 14px;color:#5d4230;border-bottom:1px solid #f0e9e0"><strong>${escapeHtml(name)}</strong></td></tr>
        <tr><td style="padding:10px 14px;color:#8c6545;border-bottom:1px solid #f0e9e0">Email</td><td style="padding:10px 14px;color:#5d4230;border-bottom:1px solid #f0e9e0"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        ${whatsapp ? `<tr><td style="padding:10px 14px;color:#8c6545;border-bottom:1px solid #f0e9e0">WhatsApp</td><td style="padding:10px 14px;color:#5d4230;border-bottom:1px solid #f0e9e0">${escapeHtml(whatsapp)}</td></tr>` : ""}
        ${tripName ? `<tr><td style="padding:10px 14px;color:#8c6545;border-bottom:1px solid #f0e9e0">Trip</td><td style="padding:10px 14px;color:#5d4230;border-bottom:1px solid #f0e9e0">${escapeHtml(tripName)}</td></tr>` : ""}
        ${preferredDate ? `<tr><td style="padding:10px 14px;color:#8c6545;border-bottom:1px solid #f0e9e0">Preferred Date</td><td style="padding:10px 14px;color:#5d4230;border-bottom:1px solid #f0e9e0">${escapeHtml(preferredDate)}</td></tr>` : ""}
        ${groupSize ? `<tr><td style="padding:10px 14px;color:#8c6545;border-bottom:1px solid #f0e9e0">Group Size</td><td style="padding:10px 14px;color:#5d4230;border-bottom:1px solid #f0e9e0">${escapeHtml(groupSize)} people</td></tr>` : ""}
      </table>
      ${
        message
          ? `<div style="margin-top:16px;padding:14px;background:#fff;border-radius:8px;color:#5d4230;white-space:pre-wrap">${escapeHtml(message)}</div>`
          : ""
      }
      <p style="color:#8c6545;font-size:12px;margin-top:24px">
        Reply directly to this email to respond to ${escapeHtml(name)}.
      </p>
    </div>
  `

  try {
    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New inquiry: ${tripName || "Khenda Adventures"} — ${name}`,
      text: textBody,
      html: htmlBody,
    })
    if ((result as any).error) {
      return NextResponse.json({ error: (result as any).error?.message || "Send failed" }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Send failed" }, { status: 500 })
  }
}
