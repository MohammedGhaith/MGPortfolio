import { NextResponse } from "next/server";
import { contactSchema, escapeHtml } from "@/lib/contact";
import { contactIntents } from "@/content/site";

export const runtime = "nodejs";

// Best-effort in-memory rate limit: 5 requests per 10 minutes per IP per instance.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key === "website") return NextResponse.json({ ok: true }); // honeypot: silently accept
      fields[key] ??= issue.message;
    }
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fields },
      { status: 422 },
    );
  }

  const { intent, name, email, company, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from =
    process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.warn(
      "Contact form received a message, but RESEND_API_KEY or CONTACT_TO_EMAIL is not set.",
    );
    return NextResponse.json(
      {
        error:
          "The contact form is not connected yet. Please reach me on LinkedIn.",
      },
      { status: 503 },
    );
  }

  const intentLabel =
    contactIntents.find((i) => i.value === intent)?.label ?? intent;
  const html = `<p><strong>${escapeHtml(intentLabel)}</strong></p>
<p>${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;${company ? ` · ${escapeHtml(company)}` : ""}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio: ${intentLabel} from ${name}`.slice(0, 150),
      html,
    }),
  });

  if (!res.ok) {
    console.error("Resend error", res.status);
    return NextResponse.json(
      { error: "Sending failed. Please try again or reach me on LinkedIn." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
