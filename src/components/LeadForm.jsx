"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/data/site";

const MODE_LABELS = {
  obhliadka: "Rezervácia obhliadky / dopyt",
  dovoz: "Individuálny dovoz vozidla",
  financovanie: "Financovanie / 0 % akontácia",
  vykup: "Výkup / protihodnota",
};

export default function LeadForm({
  mode = "obhliadka",
  vehicleTitle = "",
  dark = false,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: vehicleTitle,
    note: "",
    consent: false,
    website: "", // honeypot
  });

  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setForm((prev) => ({ ...prev, vehicle: vehicleTitle }));
  }, [vehicleTitle]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    if (!form.name.trim() || (!form.phone.trim() && !form.email.trim())) {
      setStatus("error");
      setErrorMsg("Vyplň meno a aspoň telefón alebo e-mail.");
      return;
    }
    if (!form.consent) {
      setStatus("error");
      setErrorMsg("Potvrď súhlas so spracovaním kontaktných údajov.");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          vehicle: form.vehicle.trim(),
          note: form.note.trim(),
          website: form.website,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Dopyt sa nepodarilo odoslať.");
        return;
      }

      setStatus("success");
      setForm((prev) => ({
        ...prev,
        vehicle: vehicleTitle,
        note: "",
        consent: false,
      }));
    } catch {
      setStatus("error");
      setErrorMsg("Chyba siete. Skús to znova alebo zavolaj.");
    }
  }

  const surface = dark
    ? "bg-dark-surface-elevated border-dark-border text-dark-on-surface"
    : "bg-light-surface border-light-border text-light-on-surface";
  const inputClass = dark
    ? "w-full rounded-lg border border-dark-border bg-dark-surface px-3.5 py-2.5 text-sm text-dark-on-surface placeholder:text-dark-on-surface-muted focus:border-accent focus:outline-none"
    : "w-full rounded-lg border border-light-border bg-light-surface-muted px-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-muted focus:border-accent focus:outline-none";
  const mutedText = dark
    ? "text-dark-on-surface-muted"
    : "text-light-on-surface-muted";

  if (status === "success") {
    return (
      <div className={`border rounded-xl p-6 flex flex-col gap-3 ${surface}`}>
        <div className="flex items-center gap-2.5 text-accent font-semibold">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span>Dopyt odoslaný</span>
        </div>
        <p className={`text-sm ${mutedText}`}>
          Ozve sa ti niekto z {siteConfig.brandName} v {siteConfig.city}. Ak to
          ponáhľa, zavolaj na{" "}
          <a
            href={siteConfig.phoneHref}
            className="text-accent font-semibold underline"
          >
            {siteConfig.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setErrorMsg("");
            setStatus("idle");
          }}
          className="w-fit text-sm font-semibold text-accent hover:text-accent-hover"
        >
          Poslať ďalší dopyt
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`border rounded-xl p-6 flex flex-col gap-4 ${surface}`}
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-headline text-xl font-bold">
          {MODE_LABELS[mode] || MODE_LABELS.obhliadka}
        </h3>
        <p className={`text-xs ${mutedText}`}>
          {siteConfig.city} · {siteConfig.email}
        </p>
      </div>

      {/* Honeypot proti botom */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs font-semibold">
          <span className={mutedText}>Meno a priezvisko *</span>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Ján Novák"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold">
          <span className={mutedText}>Telefón (alebo e-mail) *</span>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+421 900 000 000"
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs font-semibold">
          <span className={mutedText}>E-mail (alebo telefón)</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="jan@domena.sk"
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1 text-xs font-semibold">
          <span className={mutedText}>
            {mode === "vykup"
              ? "Vaše auto (značka, rok, km)"
              : "Vozidlo / model"}
          </span>
          <input
            type="text"
            name="vehicle"
            value={form.vehicle}
            onChange={handleChange}
            placeholder="napr. Audi A6 Avant 2021"
            className={inputClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-1 text-xs font-semibold">
        <span className={mutedText}>Poznámka</span>
        <textarea
          name="note"
          rows={3}
          value={form.note}
          onChange={handleChange}
          placeholder={
            mode === "financovanie"
              ? "Orientačná splátka, záujem o 0 % akontáciu, FO/firma..."
              : "Kedy ti vyhovuje obhliadka, prípadne protihodnota..."
          }
          className={inputClass}
        />
      </label>

      <label className="flex items-start gap-2.5 text-xs cursor-pointer">
        <input
          type="checkbox"
          name="consent"
          checked={form.consent}
          onChange={handleChange}
          className="mt-0.5 rounded border-light-border text-accent focus:ring-accent"
        />
        <span className={mutedText}>
          Súhlasím so spracovaním údajov za účelom vybavenia dopytu.
        </span>
      </label>

      {errorMsg && (
        <p className="text-xs font-semibold text-amber-text bg-amber-bg px-3 py-2 rounded-lg">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-60 text-on-accent text-sm font-semibold transition-colors"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Odosielam...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Odoslať dopyt</span>
          </>
        )}
      </button>
    </form>
  );
}
