export const CONTACT_PHONE_DISPLAY = "+44 7859 293986";
export const CONTACT_PHONE_HREF = "tel:+447859293986";
export const WHATSAPP_NUMBER = "447859293986";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello BrightNest, I'd like to ask about a cleaning service.")}`;

export type WhatsAppQuoteDetails = {
  service: string;
  frequency: string;
  date: string;
  time: string;
  name: string;
  postcode: string;
  email: string;
  phone: string;
  bedrooms?: number;
  bathrooms?: number;
  binCleaning?: boolean;
  addOns?: string[];
  notes?: string;
};

export function buildWhatsAppQuoteHref(details: WhatsAppQuoteDetails) {
  const lines = [
    "Hello BrightNest, I’d like a quote for a cleaning service.",
    "",
    `Service: ${details.service}`,
    `Visit rhythm: ${details.frequency}`,
    `Preferred visit: ${details.date} at ${details.time}`,
    ...(details.bedrooms ? [`Property: ${details.bedrooms} bedroom(s), ${details.bathrooms ?? 0} bathroom(s)`] : []),
    ...(details.binCleaning ? ["Add-on: Bin cleaning"] : []),
    ...(details.addOns?.length ? [`Add-ons: ${details.addOns.join(", ")}`] : []),
    `Postcode: ${details.postcode}`,
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Email: ${details.email}`,
    ...(details.notes?.trim() ? [`Cleaning / access notes: ${details.notes.trim().slice(0, 400)}`] : []),
    "",
    "Please confirm the quote and availability. I understand this is a request, not a confirmed booking.",
  ];

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}
