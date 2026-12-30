"use client";

import { useMemo, useState } from "react";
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

function getUniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "sk"),
  );
}

export default function VehicleSearchAndTrust({
  vehicles = [],
  onFilterChange,
}) {
  const [filters, setFilters] = useState({
    brand: "",
    fuel: "",
    transmission: "",
    maxPrice: "",
  });

  const { brands, fuels, transmissions, priceSteps } = useMemo(() => {
    const safe = Array.isArray(vehicles) ? vehicles : [];
    const brands = getUniqueSorted(safe.map((v) => v?.brand));
    const fuels = getUniqueSorted(safe.map((v) => v?.fuel));
    const transmissions = getUniqueSorted(safe.map((v) => v?.transmission));

    const maxCarPrice = Math.max(
      0,
      ...safe.map((v) => Number(v?.price || 0)).filter(Number.isFinite),
    );
    const defaultSteps = [10000, 15000, 20000, 30000, 45000, 60000, 80000];
    const priceSteps =
      maxCarPrice > 0
        ? defaultSteps.filter((step) => step <= maxCarPrice + 10000)
        : [30000, 45000, 60000];

    return { brands, fuels, transmissions, priceSteps };
  }, [vehicles]);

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
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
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
                {fuels.map((fuel) => (
                  <option key={fuel} value={fuel}>
                    {fuel}
                  </option>
                ))}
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
                {transmissions.map((trans) => (
                  <option key={trans} value={trans}>
                    {trans}
                  </option>
                ))}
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
                {priceSteps.map((step) => (
                  <option key={step} value={String(step)}>
                    Do {new Intl.NumberFormat("sk-SK").format(step)} €
                  </option>
                ))}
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
