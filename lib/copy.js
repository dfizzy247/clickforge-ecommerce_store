// Small deterministic copy rewriter for ClickForge.
// This file provides lightweight, deterministic transformations to make UI copy feel original
// and aligned with the ClickForge brand. It's intentionally simple (no network calls).

const prefix = "ClickForge";

function headlineize(text) {
  if (!text) return text;
  // Ensure short, punchy headlines
  return text
    .toString()
    .replace(/Awesome|Best|Top/gi, "Premium")
    .replace(/Gear/gi, "Forge")
    .trim();
}

export function rewriteBanner(banner) {
  if (!banner) return banner;
  const out = { ...banner };
  out.smallText = out.smallText
    ? `${prefix} • ${headlineize(out.smallText)}`
    : `${prefix} • Precision performance`;
  out.midText = out.midText
    ? `${headlineize(out.midText)}`
    : "Unleash performance";
  out.largeText1 = out.largeText1
    ? `${out.largeText1}`
    : "Forged for speed";
  out.product = out.product ? `${out.product}` : ` Signature Series`;
  out.desc = out.desc
    ? paraphraseShort(out.desc)
    : `High-performance peripherals engineered for pros and enthusiasts.`;
  out.buttonText = out.buttonText ? out.buttonText : "Shop the Drop";
  return out;
}

export function rewriteProductForUI(product) {
  if (!product) return product;
  const out = { ...product };
  if (out.name) out.name = rewriteProductName(out.name);
  if (out.manufacturer) out.manufacturer = `${out.manufacturer}`;
  if (out.description) out.description = paraphraseShort(out.description);
  return out;
}

function rewriteProductName(name) {
  // Return original name without any branding suffix
  if (!name) return name;
  return name;
}

function paraphraseShort(text) {
  // Very small deterministic paraphrase to avoid duplication: replace common phrases
  if (!text) return text;
  return text
    .toString()
    .replace(/high-quality/gi, "precision-built")
    .replace(/best-in-class/gi, "pro-grade")
    .replace(/gaming/gi, "performance")
    .replace(/designed for/gi, "engineered for")
    .slice(0, 280); // keep it short
}

export function rewriteBannerList(banners = []) {
  return banners.map((b) => rewriteBanner(b));
}

export function rewriteFeaturedList(list = []) {
  return list.map((p) => rewriteProductForUI(p));
}

export function rewriteCategoryMenu(list = []) {
  return list.map((p) => rewriteProductForUI(p));
}
