import type { SiteStyleSchema } from "@elkdonis/direct-edit/site";
import { IG_FONT_VARS, IG_FONTS } from "./site-style-ig-vars";

// ============================================================================
// What an editor may change about InnerGathering's look, declared in code; the
// stored style only fills in values (katie / sunjay / art-auction pattern,
// 2026-11-20). No imports beyond a type, so the editor (browser) and the layout
// (server) can both read it.
//
// 2026-11-27: the site is dark, on the elemental scales (src/app/elemental.css).
// Each colour default below is the triplet of the scale step globals.css points
// that role at, so nothing changes until a style is SAVED. The shared surfaces,
// fields, reading layer and forum read these roles (globals.css "Roles"), so one
// colour restyles them together; kind marks and the landing's section colours
// stay on the scales. Saved values go on html:root and win.
// ============================================================================

const BODY = `"Basteleur", "Cormorant Garamond", Georgia, serif`;
const HEADING = `"Venture", Georgia, serif`;

export const SITE_STYLE: SiteStyleSchema = {
  vars: [
    { name: "--background", label: "Page", group: "Colours", kind: "hsl", default: "0 0% 2%", hint: "Neutral step 1. When set it replaces the page's soft gradient with this flat colour.", applies: { sel: "body", prop: "background" } },
    { name: "--foreground", label: "Text", group: "Colours", kind: "hsl", default: "0 0% 93.3%", on: "--background" },
    { name: "--muted-foreground", label: "Quiet text", group: "Colours", kind: "hsl", default: "0 0% 67.1%", on: "--background" },
    { name: "--card", label: "Cards and panels", group: "Colours", kind: "hsl", default: "0 0% 4.3%", hint: "Neutral step 2: surfaces, cards and pop-ups." },
    { name: "--secondary", label: "Section tint", group: "Colours", kind: "hsl", default: "0 0% 7.5%" },
    { name: "--muted", label: "Soft tint", group: "Colours", kind: "hsl", default: "0 0% 7.5%" },
    { name: "--primary", label: "Red (filled buttons)", group: "Colours", kind: "hsl", default: "0 62.2% 43.5%", hint: "Board red, step 8: filled buttons and marks in the shared components." },
    { name: "--primary-foreground", label: "Text on the buttons", group: "Colours", kind: "hsl", default: "0 0% 93.3%", on: "--primary" },
    { name: "--gold", label: "Gold", group: "Colours", kind: "hsl", default: "44.7 100% 39.2%", hint: "Board gold, step 8: rules, markers and surface accents." },
    { name: "--smoke", label: "Deep blue", group: "Colours", kind: "hsl", default: "220 72.4% 5.7%", hint: "Blue step 2: deep bands." },
    { name: "--border", label: "Lines", group: "Colours", kind: "hsl", default: "0 0% 18.8%" },
    { name: "--site-font-body", label: "Body text", group: "Type", kind: "font", default: BODY, applies: { sel: "body", prop: "font-family" } },
    { name: "--site-font-heading", label: "Headings", group: "Type", kind: "font", default: HEADING, applies: { sel: "h1, h2, h3, h4", prop: "font-family" } },
    { name: "--radius", label: "Corners", group: "Shape", kind: "length", default: "0.375rem", hint: "0 for square, 4px, 0.375rem, 1rem." },
    // The landing pages' extra faces (site-style-ig-vars.ts).
    ...IG_FONT_VARS,
  ],
  fonts: [
    { label: "Basteleur (site body)", stack: BODY },
    { label: "Venture (site headings)", stack: HEADING },
    { label: "Brothers", stack: `"Brothers", "Venture", sans-serif` },
    { label: "Georgia", stack: `Georgia, serif` },
    { label: "System sans", stack: `system-ui, sans-serif` },
    { label: "Cormorant Garamond", stack: `"Cormorant Garamond", Georgia, serif`, google: "Cormorant Garamond" },
    { label: "Playfair Display", stack: `"Playfair Display", Georgia, serif`, google: "Playfair Display" },
    { label: "Jost", stack: `"Jost", system-ui, sans-serif`, google: "Jost" },
    ...IG_FONTS,
  ],
  chrome: {
    hero: {
      label: "Landing hero", cascadeColor: true,
      parts: {
        eyebrow: { label: "Small line above" },
        title: { label: "Title" },
        subtitle: { label: "Subtitle" },
        tagline: { label: "Tagline" },
        cta: { label: "Main button" },
        signin: { label: "Sign-in button" },
      },
    },
    header: {
      label: "Header", cascadeColor: true,
      parts: {
        brand: { label: "Site name" },
        links: { label: "Menu links" },
        account: { label: "Account / Web-Portal button" },
        menu: { label: "Phone menu" },
      },
    },
    footer: {
      label: "Footer", cascadeColor: true,
      parts: {
        social: { label: "Social links" },
        contact: { label: "Email address" },
        cta: { label: "Leave a Message button" },
        legal: { label: "Copyright line" },
      },
    },
  },
};
