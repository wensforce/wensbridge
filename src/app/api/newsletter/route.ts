import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const { email } = parsed.data;

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_EMAIL_TO ?? "contact@wensbridge.com";
    const fromEmail = process.env.CONTACT_EMAIL_FROM ?? "website@wensbridge.com";

    if (!resendApiKey) {
      console.log("[Newsletter] Would subscribe:", email);
      return NextResponse.json({ success: true, dev: true });
    }
    // subscribe to newsletter throw Resend Audiance Contact API

    const subscribeRes = await fetch("https://api.resend.com/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        list_id: "aud_l9n2j8v5g7m1y6x3z4a",
      }),
    });

    if (!subscribeRes.ok) {
      const error = await subscribeRes.json();
      console.error("[Newsletter] Resend subscription error:", error);
      return NextResponse.json({ error: "Failed to subscribe to newsletter" }, { status: 500 });
    }

    // Notify internal team
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `[WENSBRIDGE] New Newsletter Subscriber: ${email}`,
        html: `<p>New subscriber: <strong>${email}</strong></p>`,
      }),
    });

    if (!res.ok) {
      const error = await res.json();
      console.error("[Newsletter] Resend error:", error);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[Newsletter] Error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
