"use client";

import { useState } from "react";
import VehicleSearchAndTrust from "@/components/VehicleSearchAndTrust";
import InventorySection from "@/components/InventorySection";

const emptyFilters = {
  brand: "",
  fuel: "",
  transmission: "",
  maxPrice: "",
};

export default function InventoryWithFilters({ vehicles = [] }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [resetKey, setResetKey] = useState(0);

  function handleResetFilters() {
    setFilters(emptyFilters);
    setResetKey((prev) => prev + 1);
  }

  return (
    <>
      <VehicleSearchAndTrust
        key={resetKey}
        vehicles={vehicles}
        onFilterChange={(nextFilters) => setFilters(nextFilters)}
      />
      <InventorySection
        vehicles={vehicles}
        filters={filters}
        onResetFilters={handleResetFilters}
      />
    </>
  );
}
