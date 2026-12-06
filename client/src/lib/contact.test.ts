import { describe, expect, it } from "vitest";
import { buildWhatsAppQuoteHref } from "./contact";

const sample = {
  service: "Deep cleaning",
  frequency: "One-off visit",
  date: "Mon, 8 June",
  time: "10:00 am",
  name: "Alex Example",
  postcode: "B1 1AA",
  email: "alex@example.com",
  phone: "+44 7700 900123",
  bedrooms: 3,
  bathrooms: 2,
  binCleaning: true,
  addOns: ["Single oven", "Fridge cleaning"],
  notes: "Please focus on the kitchen & hallway.",
};

describe("buildWhatsAppQuoteHref", () => {
  it("targets BrightNest and includes the quote details supplied by the customer", () => {
    const url = new URL(buildWhatsAppQuoteHref(sample));
    const message = url.searchParams.get("text") ?? "";

    expect(url.origin + url.pathname).toBe("https://wa.me/447859293986");
    expect(message).toContain("Service: Deep cleaning");
    expect(message).toContain("Preferred visit: Mon, 8 June at 10:00 am");
    expect(message).toContain("Property: 3 bedroom(s), 2 bathroom(s)");
    expect(message).toContain("Add-on: Bin cleaning");
    expect(message).toContain("Add-ons: Single oven, Fridge cleaning");
    expect(message).toContain("Postcode: B1 1AA");
    expect(message).toContain("Email: alex@example.com");
    expect(message).toContain("Please focus on the kitchen & hallway.");
    expect(message).toContain("not a confirmed booking");
  });

  it("omits optional details when the customer did not provide them", () => {
    const { bedrooms, bathrooms, binCleaning, addOns, notes, ...basicDetails } = sample;
    const message = new URL(buildWhatsAppQuoteHref({ ...basicDetails, binCleaning: false })).searchParams.get("text") ?? "";

    expect(message).not.toContain("Property:");
    expect(message).not.toContain("Add-on:");
    expect(message).not.toContain("Add-ons:");
    expect(message).not.toContain("Cleaning / access notes:");
  });
});
