"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

function formatPrice(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return "Cena na vyžiadanie";
  return `${new Intl.NumberFormat("sk-SK").format(num)} €`;
}

function formatCountLabel(count) {
  if (count === 1) return "1 vozidlo v ponuke";
  if (count >= 2 && count <= 4) return `${count} vozidlá v ponuke`;
  return `${count} vozidiel v ponuke`;
}

function getVehicleImage(car) {
  if (typeof car?.coverImage === "string" && car.coverImage)
    return car.coverImage;
  if (car?.coverImage?.url) return car.coverImage.url;
  if (typeof car?.image === "string" && car.image) return car.image;
  if (Array.isArray(car?.images) && car.images[0]) {
    return car.images[0].url || car.images[0].src || "/images/image_2.png";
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

function getPriceNote(car) {
  if (car?.priceNote) return car.priceNote;
  if (car?.vatDeductible) return "Možný odpočet DPH";
  return "Overený pôvod";
}

export default function InventorySection({
  vehicles = [],
  filters = { brand: "", fuel: "", transmission: "", maxPrice: "" },
  onResetFilters = () => {},
}) {
  const safeVehicles = Array.isArray(vehicles) ? vehicles : [];
  const maxPriceNum = Number(filters?.maxPrice || 0);

  const filteredVehicles = safeVehicles.filter((car) => {
    const matchBrand = !filters?.brand || car.brand === filters.brand;
    const matchFuel = !filters?.fuel || car.fuel === filters.fuel;
    const matchTrans =
      !filters?.transmission || car.transmission === filters.transmission;
    const matchPrice = !maxPriceNum || Number(car.price || 0) <= maxPriceNum;
    return matchBrand && matchFuel && matchTrans && matchPrice;
  });

  const hasActiveFilters = Boolean(
    filters?.brand || filters?.fuel || filters?.transmission || maxPriceNum,
  );

  return (
    <section id="ponuka" className="bg-light-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-xl">
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-light-on-surface text-balance">
              Aktuálna ponuka vozidiel
            </h2>
            <p className="font-body text-[15px] text-light-on-surface-muted text-pretty">
              Starostlivo vybrané vozidlá pripravené k okamžitému odberu v
              Michalovciach.
            </p>
          </div>
          <span className="font-body text-sm font-semibold text-light-on-surface-muted tabular-nums">
            {formatCountLabel(filteredVehicles.length)}
          </span>
        </div>

        {filteredVehicles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {filteredVehicles.map((car) => {
              const isReserved = isVehicleReserved(car);
              const imageSrc = getVehicleImage(car);
              const statusText = getStatusLabel(car, isReserved);
              const slug =
                typeof car.slug === "string" ? car.slug : car.slug?.current;
              const detailHref = slug ? `/vozidla/${slug}` : "#kontakt";
              const yearDisplay = car.yearLabel || car.year || "—";

              return (
                <article
                  key={car._id || slug || car.id || car.title}
                  className="bg-light-surface border border-light-border rounded-xl overflow-hidden flex flex-col justify-between h-full transition-colors duration-150 hover:border-accent"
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

                  <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
                    <header className="flex flex-col gap-1">
                      <h3 className="font-headline text-xl font-semibold text-light-on-surface">
                        <Link
                          href={detailHref}
                          className="hover:text-accent transition-colors"
                        >
                          {car.title}
                        </Link>
                      </h3>
                      {car.subtitle && (
                        <p className="text-[13px] text-light-on-surface-muted">
                          {car.subtitle}
                        </p>
                      )}
                    </header>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-1 bg-light-surface-muted p-2 rounded-lg">
                      <div className="flex flex-col px-1.5 py-1">
                        <span className="text-xs text-light-on-surface-muted">
                          Nájazd
                        </span>
                        <span className="text-[13px] text-light-on-surface tabular-nums font-semibold">
                          {car.mileage || "—"}
                        </span>
                      </div>
                      <div className="flex flex-col px-1.5 py-1">
                        <span className="text-xs text-light-on-surface-muted">
                          Výkon
                        </span>
                        <span className="text-[13px] text-light-on-surface tabular-nums font-semibold">
                          {car.power || "—"}
                        </span>
                      </div>
                      <div className="flex flex-col px-1.5 py-1">
                        <span className="text-xs text-light-on-surface-muted">
                          Palivo
                        </span>
                        <span className="text-[13px] text-light-on-surface font-semibold">
                          {car.fuel || "—"}
                        </span>
                      </div>
                      <div className="flex flex-col px-1.5 py-1">
                        <span className="text-xs text-light-on-surface-muted">
                          Prevod.
                        </span>
                        <span className="text-[13px] text-light-on-surface font-semibold">
                          {car.transmission || "—"}
                        </span>
                      </div>
                      <div className="flex flex-col px-1.5 py-1">
                        <span className="text-xs text-light-on-surface-muted">
                          Rok
                        </span>
                        <span className="text-[13px] text-light-on-surface tabular-nums font-semibold">
                          {yearDisplay}
                        </span>
                      </div>
                    </div>

                    <footer className="pt-4 border-t border-light-border flex items-center justify-between gap-4">
                      <div className="flex flex-col">
                        <span className="font-headline text-2xl font-bold text-light-on-surface tabular-nums">
                          {formatPrice(car.price)}
                        </span>
                        <span className="text-[13px] text-light-on-surface-muted">
                          {getPriceNote(car)}
                        </span>
                      </div>
                      <Link
                        href={detailHref}
                        aria-label={`Detail vozidla ${car.title}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-light-border bg-light-surface hover:bg-accent hover:border-accent hover:text-on-accent text-light-on-surface transition-colors"
                      >
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </Link>
                    </footer>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-light-surface-muted border border-light-border rounded-xl p-8 text-center flex flex-col items-center gap-4">
            <p className="font-body text-[15px] text-light-on-surface-muted">
              {hasActiveFilters
                ? "Zvoleným filtrom momentálne nezodpovedá žiadne skladové vozidlo."
                : "Momentálne nie sú v ponuke žiadne publikované vozidlá."}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="px-6 py-2.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
              >
                Zobraziť všetky vozidlá
              </button>
            )}
          </div>
        )}

        {hasActiveFilters && filteredVehicles.length > 0 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-accent hover:bg-accent-hover text-on-accent text-sm font-semibold transition-colors"
            >
              <span>Zobraziť všetky vozidlá</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
