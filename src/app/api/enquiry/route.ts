import { NextResponse } from "next/server";
import { site, enquirySubjects } from "@/lib/site";

export const runtime = "nodejs";

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
  /** Honeypot — real people never fill this in. */
  website?: unknown;
};

function asString(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (asString(body.website)) {
    // Silently accept spam so bots do not learn anything useful.
    return NextResponse.json({ ok: true, delivered: true });
  }

  const name = asString(body.name, 120);
  const email = asString(body.email, 160);
  const phone = asString(body.phone, 60);
  const message = asString(body.message, 4000);
  const requested = asString(body.subject, 120);
  const subject = (enquirySubjects as readonly string[]).includes(requested)
    ? requested
    : "General enquiry";

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "A sentence or two about what you need would help.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone ? `Phone: ${phone}` : null,
    `Subject: ${subject}`,
    "",
    message,
  ].filter(Boolean) as string[];

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM ?? "Mulberry Saddle <onboarding@resend.dev>";

  if (apiKey) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [site.email],
        reply_to: email,
        subject: `Website enquiry — ${subject}`,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: "We could not send that just now. Please email us directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, delivered: true });
  }

  // No mail provider configured yet — hand the message back as a mailto link
  // so the enquiry still reaches the yard instead of disappearing.
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Website enquiry — ${subject}`,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;

  return NextResponse.json({ ok: true, delivered: false, mailto });
}
