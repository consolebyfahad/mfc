import { siteConfig } from "@/lib/site";
import { NextResponse } from "next/server";

type Body = {
  contactEmail?: string;
  username?: string;
  userId?: string;
  notes?: string;
};

function buildMailto(payload: Body): string {
  const support = process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? siteConfig.supportEmail;
  const subject = "MFC Dil Wala Burger — delete my online data";
  const body = [
    "MFC - Dil Wala Burger — data deletion request",
    "",
    `Contact email: ${payload.contactEmail ?? ""}`,
    payload.username ? `Leaderboard username: ${payload.username}` : "",
    payload.userId ? `User ID: ${payload.userId}` : "",
    "",
    "Please delete my anonymous online account and associated leaderboard data stored on your servers.",
    payload.notes ? `\nNotes:\n${payload.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `mailto:${support}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON" }, { status: 400 });
  }

  const contactEmail = (body.contactEmail ?? "").trim();
  if (!isValidEmail(contactEmail)) {
    return NextResponse.json(
      { ok: false, message: "Valid contact email is required." },
      { status: 400 },
    );
  }

  const supportTo = (process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "").trim();
  const resendKey = (process.env.RESEND_API_KEY ?? "").trim();
  const resendFrom = (process.env.RESEND_FROM_EMAIL ?? "").trim();

  const mailto = buildMailto(body);

  if (!supportTo || supportTo.includes("YOUR-SUPPORT") || !resendKey || !resendFrom) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Automated email is not configured. Use the button to open your email app — your message will only be sent if you confirm send in your mail app.",
        mailto,
      },
      { status: 501 },
    );
  }

  const text = [
    "Data deletion request — MFC – Dil Wala Burger",
    "",
    `Contact email: ${contactEmail}`,
    body.username ? `Leaderboard username: ${body.username}` : "",
    body.userId ? `User ID: ${body.userId}` : "",
    body.notes ? `Notes: ${body.notes}` : "",
    "",
    "Requested action: Delete anonymous Supabase auth user (if identifiable), player profile, and leaderboard scores associated with this user.",
    `Submitted from: ${siteConfig.siteUrl}/delete-account`,
    `Time (UTC): ${new Date().toISOString()}`,
  ]
    .filter(Boolean)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: resendFrom,
      to: [supportTo],
      reply_to: contactEmail,
      subject: "MFC — online data deletion request",
      text,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error("Resend error", res.status, errText);
    return NextResponse.json(
      {
        ok: false,
        message: "Email service failed. Use the mailto link to send your request manually.",
        mailto,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "Request received. We aim to process deletion within 30 days and will email you at the address you provided.",
  });
}