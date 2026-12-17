import { describe, expect, it } from "vitest";
import { GET } from "../src/app/api/products/route";
import {
  changeQuantity,
  MAX_QUANTITY,
  products,
  summarizeCart,
} from "../src/lib/catalog";

const [first, second] = products;

describe("demo store", () => {
  it("returns the catalog from the API", async () => {
    const response = GET();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(products);
  });

  it("counts products and totals prices in toman", () => {
    expect(summarizeCart({ [first.id]: 2, [second.id]: 1 })).toEqual({
      count: 3,
      total: 2 * first.price + second.price,
    });
  });

  it("removes items at zero, rejects unknown products and caps quantity", () => {
    expect(changeQuantity({ [first.id]: 1 }, first.id, -1)).toEqual({});
    expect(changeQuantity({}, "unknown", 1)).toEqual({});
    expect(changeQuantity({ [first.id]: MAX_QUANTITY }, first.id, 1)).toEqual({
      [first.id]: MAX_QUANTITY,
    });
  });
});
