import { SITE_URL } from "@/lib/site-config";

export function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

const CURRENCY_AR = {
  MAD: "د.م.",
  EUR: "€",
  USD: "$",
  GBP: "£",
  AED: "د.إ",
};

export function formatPrice(value, currency = "MAD", lang = "fr") {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "";
  const number = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
  const label = lang === "ar" ? CURRENCY_AR[currency] || currency : currency;
  return `${number} ${label}`;
}

export function waLink(number, message) {
  const digits = String(number || "").replace(/[^\d]/g, "");
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

// Public store links always point at the official domain, so QR codes printed
// from the dashboard or a preview never carry a platform URL.
export function shopUrl(slug) {
  const local =
    typeof window !== "undefined" &&
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?$/.test(window.location.host);
  const origin = local ? window.location.origin : SITE_URL;
  return `${origin}/s/${slug}`;
}

export function qrImageUrl(link, size = 640) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=0&data=${encodeURIComponent(link)}`;
}

export function cartMessage(shop, items, lang = "fr", customer = null) {
  const lines = items.map((item) => {
    const details = [item.brand, item.size].filter(Boolean).join(" · ");
    return `• ${item.name}${details ? ` (${details})` : ""} × ${item.qty}`;
  });
  const name = customer?.name?.trim();
  const phone = customer?.phone?.trim();

  if (lang === "ar") {
    return [
      `السلام عليكم ${shop.name}، بغيت نطلب:`,
      ...lines,
      ...(name || phone ? ["", `الزبون: ${[name, phone].filter(Boolean).join(" — ")}`] : []),
    ].join("\n");
  }
  return [
    `Bonjour ${shop.name}, je souhaite commander :`,
    ...lines,
    ...(name || phone ? ["", `Client : ${[name, phone].filter(Boolean).join(" — ")}`] : []),
  ].join("\n");
}

export function orderMessage(shop, product, lang = "ar") {
  if (!product) {
    return lang === "ar"
      ? "السلام عليكم، بغيت نسول على العطور المتوفرة عندكم."
      : `Bonjour ${shop?.name || ""}, je souhaite découvrir vos parfums disponibles.`;
  }
  return lang === "ar"
    ? `السلام عليكم، بغيت نطلب هاد العطر: ${product.name}. واش متوفر؟`
    : `Bonjour, je souhaite commander ce parfum : ${product.name}. Est-il disponible ?`;
}