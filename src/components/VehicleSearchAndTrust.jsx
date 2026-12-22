"use client";

import { useState } from "react";
import {
  FileCheck2,
  Handshake,
  ScanSearch,
  Search,
  ShieldCheck,
} from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Overený pôvod",
    subtitle: "VIN a história pred predajom",
  },
  {
    icon: ScanSearch,
    title: "Diagnostika a lak",
    subtitle: "Možnosť vlastného mechanika",
  },
  {
    icon: Handshake,
    title: "Férové jednanie",
    subtitle: "Výkup, dovoz aj 0 % akontácia",
  },
  {
    icon: FileCheck2,
    title: "Prepis a poistenie",
    subtitle: "Podklady a EČV bez stresu",
  },
];

export default function VehicleSearchAndTrust({ onFilterChange }) {
  const [filters, setFilters] = useState({
    brand: "",
    fuel: "",
    transmission: "",
    maxPrice: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    const nextFilters = { ...filters, [name]: value };
    setFilters(nextFilters);
    onFilterChange?.(nextFilters, false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    onFilterChange?.(filters, true);
    document.getElementById("ponuka")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="bg-light-surface-muted pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Prekrývajúci filter áut */}
        <div className="-mt-12 relative z-20 bg-light-surface border border-light-border rounded-2xl p-6 shadow-lg">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
          >
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-wide text-light-on-surface-muted">
                Značka
              </span>
              <select
                name="brand"
                value={filters.brand}
                onChange={handleChange}
                className="w-full rounded-lg border border-light-border bg-light-surface-muted px-3 py-2.5 text-[15px] text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
              >
                <option value="">Všetky značky</option>
                <option value="Audi">Audi</option>
                <option value="BMW">BMW</option>
                <option value="Škoda">Škoda</option>
                <option value="Volkswagen">Volkswagen</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-wide text-light-on-surface-muted">
                Palivo
              </span>
              <select
                name="fuel"
                value={filters.fuel}
                onChange={handleChange}
                className="w-full rounded-lg border border-light-border bg-light-surface-muted px-3 py-2.5 text-[15px] text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
              >
                <option value="">Všetky palivá</option>
                <option value="Diesel">Diesel</option>
                <option value="Benzín">Benzín</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-wide text-light-on-surface-muted">
                Prevodovka
              </span>
              <select
                name="transmission"
                value={filters.transmission}
                onChange={handleChange}
                className="w-full rounded-lg border border-light-border bg-light-surface-muted px-3 py-2.5 text-[15px] text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
              >
                <option value="">Všetky</option>
                <option value="Automat">Automat</option>
                <option value="Manuál">Manuál</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-wide text-light-on-surface-muted">
                Max. cena
              </span>
              <select
                name="maxPrice"
                value={filters.maxPrice}
                onChange={handleChange}
                className="w-full rounded-lg border border-light-border bg-light-surface-muted px-3 py-2.5 text-[15px] text-light-on-surface focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
              >
                <option value="">Bez obmedzenia</option>
                <option value="30000">Do 30 000 €</option>
                <option value="45000">Do 45 000 €</option>
                <option value="60000">Do 60 000 €</option>
              </select>
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span>Hľadať</span>
            </button>
          </form>
        </div>

        {/* 4 trust odznaky */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustItems.map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex items-center gap-4 bg-light-surface border border-light-border rounded-xl px-4 py-4"
            >
              <span className="w-10 h-10 rounded-full bg-accent-tint text-light-on-surface inline-flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-base font-semibold text-light-on-surface">
                  {title}
                </span>
                <span className="text-[13px] text-light-on-surface-muted">
                  {subtitle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
