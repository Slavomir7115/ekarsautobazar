"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Search } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const emptyFilters = {
  q: "",
  brand: "",
  fuel: "",
  transmission: "",
  maxPrice: "",
  onlyAvailable: false,
};

function formatPrice(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return "Cena na vyžiadanie";
  return `${new Intl.NumberFormat("sk-SK").format(num)} €`;
}

function formatCountLabel(count) {
  if (count === 1) return "1 vozidlo";
  if (count >= 2 && count <= 4) return `${count} vozidlá`;
  return `${count} vozidiel`;
}

function getVehicleImage(car) {
  if (typeof car?.coverImage === "string" && car.coverImage)
    return car.coverImage;
  if (car?.coverImage?.src) return car.coverImage.src;
  if (car?.coverImage?.url) return car.coverImage.url;
  if (Array.isArray(car?.images) && car.images[0]) {
    return car.images[0].src || car.images[0].url || "/images/image_2.png";
  }
  return "/images/image_2.png";
}

function isVehicleReserved(car) {
  return (
    car?.status === "reserved" ||
    car?.statusVariant === "warning" ||
    String(car?.status || "")
      .toLowerCase()
      .includes("rezerv")
  );
}

function getStatusLabel(car, isReserved) {
  if (car?.statusLabel) return car.statusLabel;
  if (
    typeof car?.status === "string" &&
    car.status &&
    car.status !== "reserved"
  ) {
    return car.status;
  }
  return isReserved ? "Rezervované" : "Na sklade";
}

export default function VehiclesArchiveClient({ vehicles = [] }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [sortBy, setSortBy] = useState("newest");

  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];

  const options = useMemo(() => {
    const brands = [
      ...new Set(safeVehicles.map((v) => v.brand).filter(Boolean)),
    ].sort();
    const fuels = [
      ...new Set(safeVehicles.map((v) => v.fuel).filter(Boolean)),
    ].sort();
    const transmissions = [
      ...new Set(safeVehicles.map((v) => v.transmission).filter(Boolean)),
    ].sort();
    return { brands, fuels, transmissions };
  }, [safeVehicles]);

  const filteredVehicles = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const maxPriceNum = Number(filters.maxPrice || 0);

    const list = safeVehicles.filter((car) => {
      const hay =
        `${car.title || ""} ${car.subtitle || ""} ${car.brand || ""} ${car.bodyType || ""}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (filters.brand && car.brand !== filters.brand) return false;
      if (filters.fuel && car.fuel !== filters.fuel) return false;
      if (filters.transmission && car.transmission !== filters.transmission)
        return false;
      if (maxPriceNum && Number(car.price || 0) > maxPriceNum) return false;
      if (filters.onlyAvailable && isVehicleReserved(car)) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0),
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0),
      );
    }
    if (sortBy === "year-desc") {
      return [...list].sort(
        (a, b) => Number(b.year || 0) - Number(a.year || 0),
      );
    }
    return list;
  }, [safeVehicles, filters, sortBy]);

  const hasActiveFilters = Boolean(
    filters.q.trim() ||
    filters.brand ||
    filters.fuel ||
    filters.transmission ||
    filters.maxPrice ||
    filters.onlyAvailable,
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />

      <main className="flex-1">
        {/* Hlavička archívu */}
        <section className="bg-dark-surface border-b border-dark-border py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
            <nav
              aria-label="Omrvinková navigácia"
              className="flex items-center gap-2 text-[13px] text-dark-on-surface-muted"
            >
              <Link
                href="/"
                className="hover:text-dark-on-surface transition-colors"
              >
                Domov
              </Link>
              <span>/</span>
              <span className="text-dark-on-surface">Vozidlá</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-2xl">
                <h1 className="font-headline text-3xl sm:text-4xl font-bold text-dark-on-surface text-balance">
                  Archív vozidiel na sklade
                </h1>
                <p className="text-[15px] text-dark-on-surface-muted text-pretty">
                  Kompletná ponuka overených vozidiel v Michalovciach. Filtrujte
                  podľa značky, paliva, prevodovky alebo rozpočtu.
                </p>
              </div>
              <span className="text-sm font-semibold text-accent tabular-nums">
                {formatCountLabel(filteredVehicles.length)}
              </span>
            </div>
          </div>
        </section>

        {/* Filtre + mriežka */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <div className="bg-light-surface-muted border border-light-border rounded-xl p-4 sm:p-6 flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <label className="relative lg:col-span-2 flex items-center">
                  <Search
                    className="w-4 h-4 text-light-on-surface-muted absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={filters.q}
                    onChange={(e) =>
                      setFilters((p) => ({ ...p, q: e.target.value }))
                    }
                    placeholder="Hľadať model, motorizáciu..."
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-light-surface border border-light-border text-sm text-light-on-surface"
                  />
                </label>

                <select
                  value={filters.brand}
                  onChange={(e) =>
                    setFilters((p) => ({ ...p, brand: e.target.value }))
                  }
                  aria-label="Značka"
                  className="px-3 py-2.5 rounded-lg bg-light-surface border border-light-border text-sm text-light-on-surface"
                >
                  <option value="">Všetky značky</option>
                  {options.brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>

                <select
                  value={filters.fuel}
                  onChange={(e) =>
                    setFilters((p) => ({ ...p, fuel: e.target.value }))
                  }
                  aria-label="Palivo"
                  className="px-3 py-2.5 rounded-lg bg-light-surface border border-light-border text-sm text-light-on-surface"
                >
                  <option value="">Všetky palivá</option>
                  {options.fuels.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>

                <select
                  value={filters.transmission}
                  onChange={(e) =>
                    setFilters((p) => ({ ...p, transmission: e.target.value }))
                  }
                  aria-label="Prevodovka"
                  className="px-3 py-2.5 rounded-lg bg-light-surface border border-light-border text-sm text-light-on-surface"
                >
                  <option value="">Všetky prevodovky</option>
                  {options.transmissions.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Triedenie"
                  className="px-3 py-2.5 rounded-lg bg-light-surface border border-light-border text-sm text-light-on-surface"
                >
                  <option value="newest">Najnovšie pridané</option>
                  <option value="price-asc">Cena: od najnižšej</option>
                  <option value="price-desc">Cena: od najvyššej</option>
                  <option value="year-desc">Rok: od najnovšieho</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-4">
                  <label className="flex items-center gap-2 text-sm text-light-on-surface">
                    <span>Max. cena (€):</span>
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={filters.maxPrice}
                      onChange={(e) =>
                        setFilters((p) => ({ ...p, maxPrice: e.target.value }))
                      }
                      placeholder="napr. 25000"
                      className="w-32 px-3 py-1.5 rounded-lg bg-light-surface border border-light-border text-sm tabular-nums"
                    />
                  </label>

                  <label className="flex items-center gap-2 text-sm text-light-on-surface cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.onlyAvailable}
                      onChange={(e) =>
                        setFilters((p) => ({
                          ...p,
                          onlyAvailable: e.target.checked,
                        }))
                      }
                      className="rounded border-light-border"
                    />
                    <span>Len voľné (bez rezervácie)</span>
                  </label>
                </div>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => setFilters(emptyFilters)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-light-on-surface hover:text-accent transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Zrušiť filtre</span>
                  </button>
                )}
              </div>
            </div>

            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredVehicles.map((car) => {
                  const isReserved = isVehicleReserved(car);
                  const imageSrc = getVehicleImage(car);
                  const statusText = getStatusLabel(car, isReserved);
                  const slug =
                    typeof car.slug === "string" ? car.slug : car.slug?.current;
                  const detailHref = slug ? `/vozidla/${slug}` : "/#kontakt";

                  return (
                    <article
                      key={car._id || slug || car.title}
                      className="bg-light-surface border border-light-border rounded-xl overflow-hidden flex flex-col justify-between h-full hover:border-accent transition-colors"
                    >
                      <Link
                        href={detailHref}
                        className="aspect-[16/10] bg-light-surface-muted relative overflow-hidden block"
                      >
                        <img
                          src={imageSrc}
                          alt={car.coverImage?.alt || car.title || "Vozidlo"}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <span
                            role="status"
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                              isReserved
                                ? "bg-amber-bg text-amber-text"
                                : "bg-emerald-bg text-emerald-text"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isReserved ? "bg-amber-text" : "bg-emerald-text"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{statusText}</span>
                          </span>
                        </div>
                      </Link>

                      <div className="p-5 flex flex-col gap-4 flex-1 justify-between">
                        <div className="flex flex-col gap-1">
                          <h2 className="font-headline text-lg font-bold text-light-on-surface">
                            <Link
                              href={detailHref}
                              className="hover:text-accent transition-colors"
                            >
                              {car.title}
                            </Link>
                          </h2>
                          <p className="text-[13px] text-light-on-surface-muted tabular-nums">
                            {car.yearLabel || car.year || "—"} ·{" "}
                            {car.mileage || "—"} · {car.fuel || "—"} ·{" "}
                            {car.transmission || "—"}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-light-border flex items-center justify-between gap-3">
                          <div className="flex flex-col">
                            <span className="font-headline text-xl font-bold text-light-on-surface tabular-nums">
                              {formatPrice(car.price)}
                            </span>
                            {car.vatDeductible && (
                              <span className="text-xs text-light-on-surface-muted">
                                Možný odpočet DPH
                              </span>
                            )}
                          </div>
                          <Link
                            href={detailHref}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-light-on-surface hover:text-accent"
                          >
                            <span>Detail</span>
                            <ArrowRight
                              className="w-4 h-4"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-light-surface-muted border border-light-border rounded-xl p-10 text-center flex flex-col items-center gap-4">
                <p className="text-[15px] text-light-on-surface-muted">
                  {hasActiveFilters
                    ? "Zvoleným filtrom nezodpovedá žiadne vozidlo v archíve."
                    : "V archíve zatiaľ nie sú žiadne publikované vozidlá."}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => setFilters(emptyFilters)}
                    className="px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
                  >
                    Zobraziť všetky vozidlá
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
