export function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function formatPrice(value, currency = "MAD") {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "";
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
    }).format(amount);
  } catch {
    return `${amount} ${currency}`;
  }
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

export function orderMessage(shop, product) {
  if (!product) {
    return `Hello ${shop.name}, I found your catalogue on Perfume QR and I would like some advice.`;
  }
  const details = [product.size, formatPrice(product.price, shop.currency)]
    .filter(Boolean)
    .join(" — ");
  return `Hello ${shop.name}, I am interested in ${product.name}${
    details ? ` (${details})` : ""
  }. Is it available?`;
}