"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";

const FORM_CONFIG = {
  general: {
    title: "Napíšte nám",
    subtitle:
      "Ozveme sa vám spravidla do niekoľkých hodín počas pracovného dňa.",
    button: "Odoslať správu",
  },
  vehicle: {
    title: "Mám záujem o toto vozidlo",
    subtitle:
      "Dohodnite si obhliadku, skúšobnú jazdu alebo si vyžiadajte VIN a overenie.",
    button: "Odoslať dopyt k vozidlu",
  },
  import: {
    title: "Nezáväzný dopyt na dovoz auta",
    subtitle:
      "Napíšte nám vašu predstavu a pošleme vám preverené ponuky zo zahraničia.",
    button: "Odoslať dopyt na dovoz",
  },
  buyback: {
    title: "Ocenenie a výkup vášho auta",
    subtitle:
      "Pošlite základné údaje o vozidle a ozveme sa vám s orientačnou ponukou.",
    button: "Požiadať o ocenenie",
  },
  financing: {
    title: "Požiadať o kalkuláciu financovania",
    subtitle: "Pripravíme vám mesačnú splátku na mieru bez skrytých poplatkov.",
    button: "Odoslať žiadosť o kalkuláciu",
  },
};

export default function ContactForm({
  type = "general",
  vehicleTitle = "",
  vehicleUrl = "",
  vehiclePrice = "",
  compact = false,
}) {
  const config = FORM_CONFIG[type] || FORM_CONFIG.general;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message:
      type === "vehicle" && vehicleTitle
        ? `Dobrý deň, mám záujem o vozidlo ${vehicleTitle}. Prosím o viac informácií / termín obhliadky.`
        : "",
    // Špecifické polia podľa služby
    budget: "",
    carSpec: "",
    year: "",
    mileage: "",
    downPayment: "",
    months: "48",
    website: "", // honeypot proti spamu
  });

  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (form.website) return; // bot honeypot

    setStatus("sending");
    setErrorMsg("");

    const extraDetails = [];
    if (vehiclePrice) extraDetails.push(`Cena vozidla: ${vehiclePrice}`);
    if (vehicleUrl) extraDetails.push(`URL vozidla: ${vehicleUrl}`);
    if (type === "import") {
      if (form.carSpec) extraDetails.push(`Hľadané auto: ${form.carSpec}`);
      if (form.budget) extraDetails.push(`Rozpočet: ${form.budget}`);
    }
    if (type === "buyback") {
      if (form.carSpec) extraDetails.push(`Značka a model: ${form.carSpec}`);
      if (form.year) extraDetails.push(`Rok výroby: ${form.year}`);
      if (form.mileage) extraDetails.push(`Nájazd: ${form.mileage} km`);
    }
    if (type === "financing") {
      if (form.downPayment) extraDetails.push(`Akontácia: ${form.downPayment}`);
      if (form.months)
        extraDetails.push(`Doba splácania: ${form.months} mesiacov`);
    }

    const noteParts = [
      form.message.trim(),
      extraDetails.length > 0 ? extraDetails.join("\n") : "",
    ].filter(Boolean);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: type,
          name: form.name,
          phone: form.phone,
          email: form.email,
          vehicle: vehicleTitle || form.carSpec,
          note: noteParts.join("\n\n"),
          website: form.website,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Správu sa nepodarilo odoslať.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Nastala chyba pri odosielaní. Skúste nám zavolať.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="bg-light-surface border border-light-border rounded-xl p-6 sm:p-8 flex flex-col items-center text-center gap-3">
        <CheckCircle2
          className="w-10 h-10 text-emerald-text"
          aria-hidden="true"
        />
        <h3 className="font-headline text-xl font-bold text-light-on-surface">
          Dopyt bol odoslaný
        </h3>
        <p className="text-sm text-light-on-surface-muted max-w-md">
          Ďakujeme za správu. Ozveme sa vám čo najskôr na telefón alebo e-mail,
          ktorý ste uviedli.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-accent hover:underline"
        >
          Odoslať ďalšiu správu
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-light-surface border border-light-border rounded-xl ${
        compact ? "p-5" : "p-6 sm:p-8"
      } flex flex-col gap-5`}
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-headline text-xl font-bold text-light-on-surface">
          {config.title}
        </h3>
        <p className="text-sm text-light-on-surface-muted">{config.subtitle}</p>
      </div>

      {/* Skrytý honeypot proti spamu */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={(e) => updateField("website", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {type === "vehicle" && vehicleTitle && (
        <div className="bg-light-surface-muted border border-light-border rounded-lg px-4 py-3 text-sm">
          <span className="text-light-on-surface-muted">Vozidlo: </span>
          <strong className="text-light-on-surface">{vehicleTitle}</strong>
          {vehiclePrice && (
            <span className="text-light-on-surface-muted">
              {" "}
              · {vehiclePrice}
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-light-on-surface">
            Meno a priezvisko *
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Ján Novák"
            className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-semibold text-light-on-surface">Telefón *</span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+421 900 000 000"
            className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-semibold text-light-on-surface">E-mail</span>
        <input
          type="email"
          value={form.email}
          onChange={(e) => updateField("email", e.target.value)}
          placeholder="jan@priklad.sk"
          className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </label>

      {type === "import" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">
              Aké auto hľadáte?
            </span>
            <input
              type="text"
              value={form.carSpec}
              onChange={(e) => updateField("carSpec", e.target.value)}
              placeholder="napr. Škoda Octavia, 2.0 TDI, automat"
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">
              Rozpočet (€)
            </span>
            <input
              type="text"
              value={form.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              placeholder="napr. do 20 000 €"
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
        </div>
      )}

      {type === "buyback" && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="flex flex-col gap-1.5 text-sm sm:col-span-1">
            <span className="font-semibold text-light-on-surface">
              Značka a model
            </span>
            <input
              type="text"
              value={form.carSpec}
              onChange={(e) => updateField("carSpec", e.target.value)}
              placeholder="VW Passat 2.0 TDI"
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">
              Rok výroby
            </span>
            <input
              type="text"
              value={form.year}
              onChange={(e) => updateField("year", e.target.value)}
              placeholder="2019"
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">
              Nájazd (km)
            </span>
            <input
              type="text"
              value={form.mileage}
              onChange={(e) => updateField("mileage", e.target.value)}
              placeholder="145 000"
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
        </div>
      )}

      {type === "financing" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">
              Akontácia (€)
            </span>
            <input
              type="text"
              value={form.downPayment}
              onChange={(e) => updateField("downPayment", e.target.value)}
              placeholder="napr. 3 000 € alebo 0 %"
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-semibold text-light-on-surface">
              Doba splácania
            </span>
            <select
              value={form.months}
              onChange={(e) => updateField("months", e.target.value)}
              className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="24">24 mesiacov</option>
              <option value="36">36 mesiacov</option>
              <option value="48">48 mesiacov</option>
              <option value="60">60 mesiacov</option>
              <option value="72">72 mesiacov</option>
              <option value="84">84 mesiacov</option>
            </select>
          </label>
        </div>
      )}

      <label className="flex flex-col gap-1.5 text-sm">
        <span className="font-semibold text-light-on-surface">
          Správa / poznámka
        </span>
        <textarea
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Napíšte bližšie informácie alebo preferovaný čas, kedy vám môžeme zavolať..."
          className="px-3.5 py-2.5 rounded-lg bg-light-surface-muted border border-light-border text-sm text-light-on-surface focus:outline-none focus:ring-2 focus:ring-accent resize-y"
        />
      </label>

      {status === "error" && (
        <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-60 text-on-accent text-sm font-semibold transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{status === "sending" ? "Odosielam..." : config.button}</span>
      </button>

      <p className="text-xs text-light-on-surface-muted">
        Odoslaním súhlasíte so spracovaním osobných údajov za účelom vybavenia
        vášho dopytu v súlade s{" "}
        <Link
          href="/ochrana-osobnych-udajov"
          className="text-accent underline hover:text-accent-hover"
        >
          ochranou osobných údajov
        </Link>
        .
      </p>
    </form>
  );
}
