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

export function shopUrl(slug) {
  const origin = typeof window === "undefined" ? "" : window.location.origin;
  return `${origin}/s/${slug}`;
}

export function qrImageUrl(link, size = 640) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=0&data=${encodeURIComponent(link)}`;
}

export function cartMessage(shop, items, lang = "fr", customer = null) {
  const lines = items.map((item) => {
    const details = [item.brand, item.size, formatPrice(item.price, shop.currency, lang)]
      .filter(Boolean)
      .join(" · ");
    return `• ${item.name}${details ? ` (${details})` : ""} × ${item.qty}`;
  });
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const totalLabel =
    total > 0
      ? formatPrice(total, shop.currency, lang)
      : lang === "ar"
        ? "يُحدَّد عند التأكيد"
        : "à confirmer";
  const name = customer?.name?.trim();
  const phone = customer?.phone?.trim();

  if (lang === "ar") {
    return [
      `مرحباً ${shop.name}، أرغب في طلب:`,
      ...lines,
      "",
      `المجموع: ${totalLabel}`,
      ...(name || phone ? ["", `الزبون: ${[name, phone].filter(Boolean).join(" — ")}`] : []),
    ].join("\n");
  }
  return [
    `Bonjour ${shop.name}, je souhaite commander :`,
    ...lines,
    "",
    `Total : ${totalLabel}`,
    ...(name || phone ? ["", `Client : ${[name, phone].filter(Boolean).join(" — ")}`] : []),
  ].join("\n");
}

export function orderMessage(shop, product, lang = "fr") {
  if (!product) {
    return lang === "ar"
      ? `مرحباً ${shop.name}، وجدت كتالوجكم على Perfume QR وأرغب في نصيحتكم.`
      : `Bonjour ${shop.name}, j'ai trouvé votre catalogue sur Perfume QR et je souhaite un conseil.`;
  }
  const details = [
    product.size,
    Number(product.price) > 0 ? formatPrice(product.price, shop.currency, lang) : null,
  ]
    .filter(Boolean)
    .join(" — ");
  return lang === "ar"
    ? `مرحباً ${shop.name}، أنا مهتم بـ ${product.name}${details ? ` (${details})` : ""}. هل هو متوفر؟`
    : `Bonjour ${shop.name}, je suis intéressé par ${product.name}${
        details ? ` (${details})` : ""
      }. Est-il disponible ?`;
}