export const SITE_URL = "https://perfumeqr.com";

export const CONTACT_WHATSAPP = "212635670331";

const MESSAGES = {
  ar: "سلام، شفت خدمة Perfume QR وبغيت نعرف كيفاش نقدر ندير ستور رقمي خاص بمحل العطور ديالي.",
  fr: "Bonjour, je suis intéressé par votre service Perfume QR. Je souhaite créer ma propre boutique digitale pour mon magasin de parfums.",
};

export function contactWaLink(lang = "ar") {
  return `https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(
    MESSAGES[lang] ?? MESSAGES.ar,
  )}`;
}