export const SITE_URL = "https://perfumeqr.com";

export const CONTACT_WHATSAPP = "212635670331";

const MESSAGES = {
  ar: "السلام عليكم، بغيت نعرف أكثر على Perfume QR ونفتح متجر رقمي لمحل العطور ديالي.",
  fr: "Bonjour, je souhaite en savoir plus sur Perfume QR et ouvrir une boutique en ligne pour ma parfumerie.",
};

export function contactWaLink(lang = "ar") {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(
    MESSAGES[lang] ?? MESSAGES.ar,
  )}`;
}