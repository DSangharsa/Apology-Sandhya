import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request: Request) {
  if (!resend) {
    console.error("[forgiveness] RESEND_API_KEY is not configured");
    return NextResponse.json({ ok: true });
  }

  const to = process.env.MY_EMAIL;
  if (!to) {
    console.error("[forgiveness] MY_EMAIL is not configured");
    return NextResponse.json({ ok: true });
  }

  let body: { response?: string };
  try {
    body = (await request.json()) as { response?: string };
  } catch {
    console.error("[forgiveness] Invalid request body");
    return NextResponse.json({ ok: true });
  }

  const response = body?.response;
  if (response !== "yes" && response !== "no") {
    console.error("[forgiveness] Invalid response value:", response);
    return NextResponse.json({ ok: true });
  }

  const isYes = response === "yes";

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "Apology-Sandhya <onboarding@resend.dev>",
      to: [to],
      subject: "Sandhya responded to your letter",
      text: [
        isYes
          ? "Sandhya selected YES on the forgiveness page. ❤️"
          : "Sandhya selected NO on the forgiveness page.",
        "",
        `Timestamp: ${new Date().toISOString()}`,
        `Response: ${response.toUpperCase()}`,
        "Website: Apology-Sandhya",
      ].join("\n"),
    });
  } catch (error) {
    console.error("[forgiveness] Failed to send email:", error);
  }

  return NextResponse.json({ ok: true });
}