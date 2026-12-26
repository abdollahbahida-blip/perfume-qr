// Perfume notes are stored once per language and always shown in the visitor's
// language, presented as an elegant dotted line ( • ).
const SEPARATORS = /[,،;؛|•·\n\/]+/;

export function splitNotes(value) {
  return String(value ?? "")
    .split(SEPARATORS)
    .map((note) => note.trim())
    .filter(Boolean);
}

export function productNotes(product, lang = "ar") {
  if (!product) return [];
  const primary = lang === "fr" ? product.notes_fr : product.notes_ar;
  const fallback = lang === "fr" ? product.notes_ar : product.notes_fr;
  return splitNotes(primary || fallback || product.notes);
}

export function notesLine(product, lang = "ar") {
  return productNotes(product, lang).join(" • ");
}