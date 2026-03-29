import { NextResponse } from "next/server";

type Body = {
  name?: string;
  email?: string;
  message?: string;
  package?: string;
  locale?: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const pkg = String(body.package ?? "").trim();
  const locale = String(body.locale ?? "uk").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
  }

  const text = [
    `New portfolio lead (${locale.toUpperCase()})`,
    `Package: ${pkg}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Message: ${message}`,
  ].join("\n");

  const upstream = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
    }),
  });

  if (!upstream.ok) {
    return NextResponse.json({ error: "Failed to notify" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
