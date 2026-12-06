export const CONTACT_WHATSAPP = "212635670331";

const MESSAGES = {
  ar: "السلام عليكم، أرغب في معرفة المزيد عن Perfume QR وفتح متجر رقمي لمحل العطور الخاص بي.",
  fr: "Bonjour, je souhaite en savoir plus sur Perfume QR et ouvrir une boutique en ligne pour ma parfumerie.",
};

export function contactWaLink(lang = "ar") {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(
    MESSAGES[lang] ?? MESSAGES.ar,
  )}`;
}