/**
 * Whether a case study's picture is a real photograph. Some studies only have a placeholder
 * (a flat colour or an abstract wash); those show their practice's drawing instead of
 * presenting the placeholder as a picture of the work.
 */
const PHOTOS = ["/media/case-healthcare.webp", "/media/case-sales.webp", "/media/case-food.webp", "/media/case-engineering.webp"];

/** The placeholders as they were uploaded to the CMS: its image addresses carry the file's own hash. */
const PLACEHOLDERS = [
  "8dfb0ffc262f47ae552ced63a832fef6de6e2fa4",
  "141034f67d5fdc9c22501c85f3529d2eef14d87e",
  "5ababf899cddec67ffaeed4d4db620a3519bb957",
  "7fe1520039612cc1165af5c51c5521dc598c4777",
  "7cfea1f4af528dd48dfa34b3bc11200c8d54f6fb",
];

export function hasCasePhoto(src: string): boolean {
  if (PLACEHOLDERS.some((hash) => src.includes(hash))) return false;
  return PHOTOS.includes(src) || src.startsWith("https://") || src.startsWith("http://");
}
