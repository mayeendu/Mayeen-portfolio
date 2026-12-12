import { getMongoClient } from "@/lib/mongodb";
import { isValidEmail } from "@/lib/validate";

// Best-effort rate limit: 5 messages per IP per 10 minutes (per server instance).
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

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(name: string, email: string, message: string): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad-request" }, { status: 400 });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = str(body.name).slice(0, 100);
  const email = str(body.email).slice(0, 200);
  const message = str(body.message).slice(0, 5000);

  // Honeypot filled: pretend success so bots learn nothing.
  if (str(body.company)) return Response.json({ ok: true });

  if (!isValidEmail(email)) return Response.json({ error: "invalid-email" }, { status: 400 });
  if (!name || !message) return Response.json({ error: "missing-fields" }, { status: 400 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) return Response.json({ error: "rate-limited" }, { status: 429 });

  const canEmail = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  const mongo = getMongoClient();

  if (!canEmail && !mongo) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] No RESEND or MONGODB env set. Message received:", { name, email, message });
      return Response.json({ ok: true });
    }
    console.error("[contact] Contact form is not configured: set RESEND_API_KEY/CONTACT_TO_EMAIL or MONGODB_URI.");
    return Response.json({ error: "not-configured" }, { status: 500 });
  }

  const tasks: Promise<unknown>[] = [];
  if (mongo) {
    tasks.push(
      mongo.then((client) =>
        client.db(process.env.MONGODB_DB ?? "portfolio").collection("messages").insertOne({ name, email, message, createdAt: new Date() }),
      ),
    );
  }
  if (canEmail) tasks.push(sendEmail(name, email, message));

  const results = await Promise.allSettled(tasks);
  results.forEach((r) => r.status === "rejected" && console.error("[contact]", r.reason));

  // Succeed if at least one delivery path worked.
  if (results.some((r) => r.status === "fulfilled")) return Response.json({ ok: true });
  return Response.json({ error: "send-failed" }, { status: 502 });
}
