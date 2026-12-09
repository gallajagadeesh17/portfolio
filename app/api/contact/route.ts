import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT_EMAIL = "jagadeesh.galla20@gmail.com";

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!message || message.length < 10) {
    return NextResponse.json(
      { error: "Please enter a message (at least 10 characters)." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet (missing RESEND_API_KEY). Use the direct email option below.",
        code: "NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "Portfolio Contact <onboarding@resend.dev>";

  const subject = topic
    ? `[Portfolio] ${topic} — from ${name}`
    : `[Portfolio] New message from ${name}`;

  const textBody = [
    `Name: ${name}`,
    `Email: ${email}`,
    topic ? `Topic / Role: ${topic}` : null,
    "",
    "Message:",
    message,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject,
        text: textBody,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver email through the mail provider right now. Please use the direct email link below.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: `Sent to ${RECIPIENT_EMAIL}` },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "Network error while sending your message. Please use the direct email link below.",
      },
      { status: 502 }
    );
  }
}
