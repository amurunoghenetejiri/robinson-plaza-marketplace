import { describe, expect, it } from "vitest";

import { emptyProductFilters, filterProducts, products } from "@/lib/marketplace-data";

describe("marketplace catalogue filters", () => {
  it("searches laptop listings across multiple stores", () => {
    const results = filterProducts(products, { ...emptyProductFilters, query: "laptop" });
    const storeIds = new Set(results.map((product) => product.storeId));

    expect(results.map((product) => product.id)).toContain("lenovo-thinkpad-e14");
    expect(results.map((product) => product.id)).toContain("hp-pavilion-laptop");
    expect(storeIds).toEqual(new Set(["tech-world", "digital-zone"]));
  });

  it("includes appliance listings in the Home and Living category", () => {
    const results = filterProducts(products, { ...emptyProductFilters, category: "home-living" });

    expect(results.map((product) => product.id)).toContain("kitchen-blender-set");
  });

  it("returns only products listed as UK Used when that condition is selected", () => {
    const results = filterProducts(products, { ...emptyProductFilters, condition: "UK Used" });

    expect(results).toHaveLength(3);
    expect(results.every((product) => product.condition === "UK Used")).toBe(true);
  });

  it("keeps products at or above the selected rating", () => {
    const results = filterProducts(products, { ...emptyProductFilters, rating: 4.8 });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((product) => product.rating >= 4.8)).toBe(true);
  });
});