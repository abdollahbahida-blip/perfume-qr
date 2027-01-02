export const SITE_URL = "https://perfumeqr.com";

// Every contact and "I want my own store" action on the site opens this exact
// WhatsApp conversation.
export const CONTACT_WHATSAPP = "212635670331";

export const CONTACT_MESSAGE =
  "سلام، مهتم بالمتجر الإلكتروني ديال العطور بـ900 درهم. بغيت نعرف كيفاش نقدر نبدا.";

export const PRICE = "900 درهم";

export function contactWaLink() {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(CONTACT_MESSAGE)}`;
}