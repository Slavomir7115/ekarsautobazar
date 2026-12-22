import { NextResponse } from "next/server";

const RECIPIENT = process.env.LEAD_TO_EMAIL || "info@ekarsautobazar.sk";

function clean(val, max = 500) {
  return String(val || "")
    .trim()
    .slice(0, max);
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Honeypot
    if (clean(body.website, 100)) {
      return NextResponse.json({ ok: true });
    }

    const mode = clean(body.mode, 40) || "obhliadka";
    const name = clean(body.name, 120);
    const phone = clean(body.phone, 40);
    const email = clean(body.email, 160);
    const vehicle = clean(body.vehicle, 180);
    const note = clean(body.note, 2000);

    if (!name || (!phone && !email)) {
      return NextResponse.json(
        { error: "Chýba meno alebo kontakt." },
        { status: 400 },
      );
    }

    const subject = `[EKARS ${mode}] ${name}${vehicle ? ` — ${vehicle}` : ""}`;
    const text = [
      `Typ dopytu: ${mode}`,
      `Meno: ${name}`,
      `Telefón: ${phone || "-"}`,
      `E-mail: ${email || "-"}`,
      `Vozidlo: ${vehicle || "-"}`,
      `Poznámka:\n${note || "-"}`,
    ].join("\n");

    // Odoslanie cez Resend (ak je nastavený RESEND_API_KEY)
    if (process.env.RESEND_API_KEY) {
      const from = process.env.LEAD_FROM_EMAIL || "dopyty@ekarsautobazar.sk";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [RECIPIENT],
          reply_to: email || undefined,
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
      console.log("LEAD (dev fallback):", { RECIPIENT, subject, text });
    }

    // Voliteľný webhook (napr. Make / n8n / Google Sheets / CRM)
    if (process.env.LEAD_WEBHOOK_URL) {
      fetch(process.env.LEAD_WEBHOOK_URL, {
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
      }).catch((err) => console.error("Webhook error:", err));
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
