import { NextResponse } from "next/server";

function clean(val, max = 500) {
  return String(val || "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);
}

function cleanMultiline(val, max = 2000) {
  return String(val || "")
    .trim()
    .slice(0, max);
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot
    if (clean(body?.website, 100)) {
      return NextResponse.json({ ok: true });
    }

    const mode = clean(body?.mode, 40) || "obhliadka";
    const name = clean(body?.name, 120);
    const phone = clean(body?.phone, 40);
    const email = clean(body?.email, 160);
    const vehicle = clean(body?.vehicle, 180);
    const note = cleanMultiline(body?.note, 2000);

    if (!name || (!phone && !email)) {
      return NextResponse.json(
        { error: "Chýba meno alebo kontakt." },
        { status: 400 },
      );
    }

    const recipient = process.env.LEAD_TO_EMAIL || "info@ekarsautobazar.sk";
    const from = process.env.LEAD_FROM_EMAIL || "onboarding@resend.dev";

    const subject = `[EKARS ${mode}] ${name}${vehicle ? ` — ${vehicle}` : ""}`;
    const text = [
      `Typ dopytu: ${mode}`,
      `Meno: ${name}`,
      `Telefón: ${phone || "-"}`,
      `E-mail: ${email || "-"}`,
      `Vozidlo: ${vehicle || "-"}`,
      `Poznámka:\n${note || "-"}`,
    ].join("\n");

    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          ...(email ? { replyTo: email } : {}),
          subject,
          text,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text().catch(() => "");
        console.error("Resend error:", resendRes.status, errText);
        return NextResponse.json(
          { error: "E-mail sa nepodarilo odoslať." },
          { status: 502 },
        );
      }
    } else {
      console.log("LEAD (dev fallback):", { recipient, subject, text });
    }

    if (process.env.LEAD_WEBHOOK_URL) {
      try {
        await fetch(process.env.LEAD_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            name,
            phone,
            email,
            vehicle,
            note,
            source: "ekarsautobazar.sk",
            createdAt: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error("Webhook error:", err);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Lead route error:", err);
    return NextResponse.json(
      { error: "Neplatná požiadavka." },
      { status: 400 },
    );
  }
}
