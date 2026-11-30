import type { SiteFont, SiteVar } from "@elkdonis/direct-edit/site";

// The landing pages' extra faces as Site style variables (generated 2026-11-20). The colour list that sat here
// (one variable per old literal) was removed 2026-11-27 when the site moved to the elemental scales.

export const IG_FONT_VARS: readonly SiteVar[] = [
  { name: "--ig-font-text", label: "Landing and workshop text", group: "Type", kind: "font", default: "\"Basteleur\", Georgia, serif" },
  { name: "--ig-font-brothers", label: "Landing section headings (Brothers)", group: "Type", kind: "font", default: "\"Brothers\", sans-serif" },
  { name: "--ig-font-display", label: "Display (Brothers over Venture)", group: "Type", kind: "font", default: "\"Brothers\", \"Venture\", sans-serif" },
  { name: "--ig-font-crimson", label: "Crimson text", group: "Type", kind: "font", default: "'Crimson Text', Georgia, serif" },
  { name: "--ig-font-mono", label: "Monospace", group: "Type", kind: "font", default: "ui-monospace, \"SF Mono\", Menlo, monospace" },
];

/** Faces the extra font variables may take, beside the schema's own list. */
export const IG_FONTS: readonly SiteFont[] = [
  { label: "Basteleur (short stack)", stack: "\"Basteleur\", Georgia, serif" },
  { label: "Brothers (sans fallback)", stack: "\"Brothers\", sans-serif" },
  { label: "Crimson Text", stack: "'Crimson Text', Georgia, serif", google: "Crimson Text" },
  { label: "Monospace", stack: "ui-monospace, \"SF Mono\", Menlo, monospace" },
];
