// TODO: replace placeholders before launch.
export const siteConfig = {
  whatsappNumber: "91XXXXXXXXXX", // placeholder — swap for the real WhatsApp Business number
  whatsappMessage: "Hi Vaylight, I'd like to get a website built.",
  contactEmail: "hello@vaylight.in", // placeholder — confirm real inbox
  instagramUrl: "https://instagram.com/vaylight", // placeholder
};

export const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappMessage
)}`;

// Single source of truth for pricing — one flat build fee, one flat annual
// hosting/maintenance fee. Update here and it flows through the whole site.
export const pricing = {
  buildPriceINR: 5999,
  hostingPriceINR: 1999,
  hostingCadence: "year" as const,
  agencyPriceINR: 20000,
};

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
