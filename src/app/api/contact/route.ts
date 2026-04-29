import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name:     z.string().min(2),
  phone:    z.string().regex(/^[6-9]\d{9}$/),
  email:    z.string().email(),
  city:     z.string().min(1),
  interest: z.string().min(1),
  message:  z.string().min(10),
});

export async function POST(request: NextRequest) {
  try {
    const body   = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { name, phone, email, city, interest, message } = parsed.data;

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail      = process.env.CONTACT_EMAIL_TO   ?? "contact@wensbridge.com";
    const fromEmail    = process.env.CONTACT_EMAIL_FROM ?? "website@wensbridge.com";

    if (!resendApiKey) {
      // Dev mode: log and return success without sending email
      console.log("[Contact Form] Would send email:", { name, phone, email, city, interest, message });
      return NextResponse.json({ success: true, dev: true });
    }

    const emailHtml = `
      <h2 style="color:#0A2540;font-family:Georgia,serif;">New Contact Form Submission — WENSBRIDGE</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px 0;color:#475569;font-size:14px;"><strong>Name:</strong></td><td style="padding:8px 0;font-size:14px;">${name}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;font-size:14px;"><strong>Phone:</strong></td><td style="padding:8px 0;font-size:14px;">${phone}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;font-size:14px;"><strong>Email:</strong></td><td style="padding:8px 0;font-size:14px;">${email}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;font-size:14px;"><strong>City:</strong></td><td style="padding:8px 0;font-size:14px;">${city}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;font-size:14px;"><strong>Interest:</strong></td><td style="padding:8px 0;font-size:14px;">${interest}</td></tr>
        <tr><td style="padding:8px 0;color:#475569;font-size:14px;"><strong>Message:</strong></td><td style="padding:8px 0;font-size:14px;">${message.replace(/\n/g, "<br>")}</td></tr>
      </table>
      <p style="color:#94A3B8;font-size:12px;margin-top:24px;">Submitted via wensbridge.com contact form</p>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from:    fromEmail,
        to:      [toEmail],
        replyTo: email,
        subject: `[WENSBRIDGE] New Inquiry from ${name} — ${interest}`,
        html:    emailHtml,
      }),
    });

    if (!res.ok) {
      console.error("[Contact] Resend error:", await res.text());
      return NextResponse.json({ error: "Email delivery failed" }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Contact] Unexpected error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
