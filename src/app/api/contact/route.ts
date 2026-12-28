import { NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";
import { BUSINESS_EMAIL } from "@/lib/business";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const business = clean(body.business, 160);
  const message = clean(body.message, 4000);

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please add your name, email and a message." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    business ? `Business: ${business}` : null,
    "",
    message,
  ].filter((l) => l !== null) as string[];

  const result = await sendEmail({
    to: BUSINESS_EMAIL,
    replyTo: email,
    subject: `New inquiry from ${name}${business ? ` (${business})` : ""}`,
    text: lines.join("\n"),
    html: lines
      .map((l) => (l ? `<p>${escapeHtml(l)}</p>` : "<br />"))
      .join(""),
  });

  if (!result.success) {
    return NextResponse.json(
      {
        error: `Sorry, the form couldn't send right now. Please email ${BUSINESS_EMAIL}.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
