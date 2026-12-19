// Ambil teks sesuai bahasa. Mendukung {en, id} atau string biasa.
export function t(value, language) {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return value;
  if (language === "IND") return value.id ?? value.en;
  return value.en;
}
