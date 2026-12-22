"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function VehicleGallery({
  images,
  title,
  status,
  statusVariant = "success",
  vatDeductible = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages =
    Array.isArray(images) && images.length > 0
      ? images.filter((img) => img?.src)
      : [{ src: "/images/image_1.png", alt: title || "Vozidlo" }];

  const total = safeImages.length;
  const current = safeImages[activeIndex] || safeImages[0];

  const badgeClass =
    statusVariant === "warning"
      ? "bg-amber-bg text-amber-text"
      : "bg-emerald-bg text-emerald-text";
  const dotClass =
    statusVariant === "warning" ? "bg-amber-text" : "bg-emerald-text";

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [images]);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (total > 1 && e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + total) % total);
      }
      if (total > 1 && e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % total);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, total]);

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Hlavná fotka */}
      <div
        className="relative w-full overflow-hidden rounded-xl border border-dark-border bg-dark-surface-container"
        style={{ aspectRatio: "16 / 9" }}
      >
        <img
          src={current.src}
          alt={current.alt || title}
          onClick={() => setLightboxOpen(true)}
          className="w-full h-full object-cover cursor-zoom-in block"
        />

        <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2">
          <span
            role="status"
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${badgeClass}`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${dotClass}`}
              aria-hidden="true"
            />
            {status}
          </span>
          {vatDeductible && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-dark-surface-elevated border border-dark-border text-accent text-xs font-semibold">
              Odpočet DPH
            </span>
          )}
        </div>
      </div>

      {/* Miniatúry */}
      {total > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {safeImages.map((img, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`overflow-hidden rounded-lg border transition-all ${
                  isActive
                    ? "border-2 border-accent"
                    : "border-dark-border opacity-80 hover:opacity-100 hover:border-accent"
                }`}
                style={{ aspectRatio: "16 / 10" }}
              >
                <img
                  src={img.src}
                  alt={img.alt || `${title} — náhľad ${index + 1}`}
                  className="w-full h-full object-cover block"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox (zobrazí sa LEN po kliknutí na fotku) */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(0, 0, 0, 0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Zavrieť"
            style={{
              position: "absolute",
              top: "20px",
              right: "20px",
            }}
            className="w-10 h-10 rounded-full bg-dark-surface-elevated border border-dark-border text-dark-on-surface flex items-center justify-center hover:border-accent"
          >
            <X className="w-5 h-5" />
          </button>

          {total > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((prev) => (prev - 1 + total) % total);
              }}
              aria-label="Predchádzajúca"
              style={{
                position: "absolute",
                left: "20px",
                top: "50%",
                transform: "translateY(-50%)",
              }}
              className="w-11 h-11 rounded-full bg-dark-surface-elevated border border-dark-border text-dark-on-surface flex items-center justify-center hover:border-accent"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <img
            src={current.src}
            alt={current.alt || title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxHeight: "85vh",
              maxWidth: "90vw",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />

          {total > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((prev) => (prev + 1) % total);
              }}
              aria-label="Ďalšia"
              style={{
                position: "absolute",
                right: "20px",
                top: "50%",
                transform: "translateY(-50%)",
              }}
              className="w-11 h-11 rounded-full bg-dark-surface-elevated border border-dark-border text-dark-on-surface flex items-center justify-center hover:border-accent"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
