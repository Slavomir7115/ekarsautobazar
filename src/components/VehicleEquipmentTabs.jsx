"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const tabLabels = {
  motor: "Motor a pohon",
  bezpecnost: "Bezpečnosť",
  komfort: "Komfort",
  multimedia: "Multimédiá",
};

export default function VehicleEquipmentTabs({ equipment = {} }) {
  const keys = Object.keys(tabLabels).filter((k) => equipment[k]?.length);
  const [activeTab, setActiveTab] = useState(keys[0] || "motor");

  if (!keys.length) return null;

  const items = equipment[activeTab] || [];

  return (
    <div className="flex flex-col gap-4">
      <div
        role="tablist"
        aria-label="Kategórie výbavy"
        className="flex flex-wrap items-center gap-2 border-b border-light-border pb-4"
      >
        {keys.map((key) => {
          const selected = key === activeTab;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                selected
                  ? "bg-accent text-on-accent"
                  : "bg-light-surface-muted border border-light-border text-light-on-surface hover:border-accent"
              }`}
            >
              {tabLabels[key]}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {items.map((item) => (
          <div key={item} className="flex items-start gap-2.5">
            <Check
              className="w-4 h-4 text-accent shrink-0 mt-1"
              aria-hidden="true"
            />
            <span className="text-[15px] text-light-on-surface">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
