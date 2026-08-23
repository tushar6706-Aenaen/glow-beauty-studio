#!/usr/bin/env node
/**
 * Generates tasteful, on-brand placeholder SVG images for every photo slot
 * referenced in `src/data/*.ts`, at the exact filename and aspect ratio the
 * real photography will need. Pure Node, zero dependencies — safe to rerun
 * any time (it overwrites deterministically, same seed -> same output).
 *
 * Run with: npm run generate:placeholders
 *
 * These are intentionally abstract (soft duotone blobs + a caption), never
 * imitating a real photo, so nobody mistakes a placeholder for real content.
 * Replace the files under /public/images with real photography before
 * launch — see /public/images/README.md.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicImages = join(__dirname, "..", "public", "images");

// Brand palette (kept in sync with src/app/globals.css tokens by hand).
const PALETTE = {
  ivory: "#FAF8F4",
  sand: "#E8E0D5",
  sandStrong: "#D9CEBD",
  clay: "#C4B4A2",
  taupe: "#8C7B6B",
  espresso: "#241F1C",
  gilt: "#A98A56",
  giltSoft: "#CDB488",
};

/** Small deterministic PRNG so re-running the script is idempotent. */
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return h;
}

const TONE_SETS = {
  neutral: [PALETTE.sand, PALETTE.clay, PALETTE.giltSoft],
  warm: [PALETTE.sandStrong, PALETTE.giltSoft, PALETTE.gilt],
  muted: [PALETTE.sand, PALETTE.sandStrong, PALETTE.clay],
};

function buildSvg({ width, height, label, seed, tone = "neutral" }) {
  const rand = mulberry32(hashSeed(seed));
  const colors = TONE_SETS[tone];
  const blobs = Array.from({ length: 3 }, (_, i) => {
    const r = (Math.min(width, height) * (0.32 + rand() * 0.22));
    const cx = width * (0.15 + rand() * 0.7);
    const cy = height * (0.15 + rand() * 0.7);
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${colors[i % colors.length]}" opacity="${(0.35 + i * 0.12).toFixed(2)}" />`;
  }).join("\n      ");

  const frameInset = Math.round(Math.min(width, height) * 0.045);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(label)}">
  <defs>
    <filter id="soften" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="${Math.round(Math.min(width, height) * 0.045)}" />
    </filter>
  </defs>
  <rect width="${width}" height="${height}" fill="${PALETTE.ivory}" />
  <g filter="url(#soften)">
      ${blobs}
  </g>
  <rect x="${frameInset}" y="${frameInset}" width="${width - frameInset * 2}" height="${height - frameInset * 2}" fill="none" stroke="${PALETTE.gilt}" stroke-opacity="0.35" stroke-width="1" />
  <text x="${frameInset + 18}" y="${height - frameInset - 18}" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.max(12, Math.round(width * 0.018))}" letter-spacing="2" fill="${PALETTE.espresso}" fill-opacity="0.55">${escapeXml(label.toUpperCase())}</text>
  <text x="${frameInset + 18}" y="${height - frameInset - 18 - Math.round(width * 0.028)}" font-family="Georgia, 'Times New Roman', serif" font-size="${Math.max(10, Math.round(width * 0.014))}" letter-spacing="3" fill="${PALETTE.gilt}">PLACEHOLDER — REPLACE WITH REAL PHOTO</text>
</svg>`;
}

function escapeXml(str) {
  return str.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]);
}

const ASPECT = {
  portrait: [800, 1000],
  square: [900, 900],
  landscape: [1000, 750],
};

const images = [
  // Hero
  { path: "hero/hero-main.svg", width: 960, height: 1200, label: "Hero — Editorial Portrait", tone: "warm" },

  // Services (4:3 — matches ServiceCard aspect)
  ...[
    ["hair-styling", "Hair Styling"],
    ["hair-spa", "Hair Spa"],
    ["facial", "Signature Facial"],
    ["cleanup", "Express Cleanup"],
    ["threading", "Threading"],
    ["waxing", "Waxing"],
    ["manicure-pedicure", "Manicure & Pedicure"],
    ["bridal-makeup", "Bridal Makeup"],
    ["party-makeup", "Party Makeup"],
  ].map(([slug, label]) => ({ path: `services/${slug}.svg`, width: 800, height: 600, label, tone: "neutral" })),

  // Gallery
  ...[
    ["salon-1", "landscape", "Salon — Reception"],
    ["salon-2", "portrait", "Salon — Styling Chairs"],
    ["salon-3", "square", "Salon — Product Shelving"],
    ["hair-1", "portrait", "Hair — Balayage Result"],
    ["hair-2", "square", "Hair — Styling Session"],
    ["hair-3", "landscape", "Hair — Spa Treatment"],
    ["hair-4", "square", "Hair — Blow-dry Detail"],
    ["makeup-1", "portrait", "Makeup — Party Look"],
    ["makeup-2", "square", "Makeup — Application"],
    ["makeup-3", "landscape", "Makeup — Station"],
    ["nails-1", "square", "Nails — Manicure"],
    ["nails-2", "portrait", "Nails — Pedicure"],
    ["bridal-1", "portrait", "Bridal — Full Look"],
    ["bridal-2", "landscape", "Bridal — Trial Session"],
    ["skin-1", "square", "Skin — Facial"],
    ["skin-2", "portrait", "Skin — Consultation"],
  ].map(([id, aspect, label]) => {
    const [width, height] = ASPECT[aspect];
    return { path: `gallery/${id}.svg`, width, height, label, tone: "muted" };
  }),

  // Before / after — same 4:5 portrait aspect on both sides so the slider aligns
  ...["hair", "makeup", "skin", "bridal"].flatMap((cat) => [
    { path: `before-after/${cat}-before-1.svg`, width: 800, height: 1000, label: `${cat} — Before`, tone: "muted" },
    { path: `before-after/${cat}-after-1.svg`, width: 800, height: 1000, label: `${cat} — After`, tone: "warm" },
  ]),

  // Offers
  ...[
    ["bridal-glow", "Bridal Glow Package"],
    ["self-care-sunday", "Self-Care Sunday"],
    ["hair-spa-ritual", "Hair Spa Ritual"],
  ].map(([id, label]) => ({ path: `offers/${id}.svg`, width: 900, height: 600, label, tone: "warm" })),

  // About
  { path: "about/owner.svg", width: 700, height: 900, label: "Owner Portrait", tone: "neutral" },
  { path: "about/story-1.svg", width: 1000, height: 750, label: "Studio Story — Interior", tone: "neutral" },
  { path: "about/story-2.svg", width: 1000, height: 750, label: "Studio Story — At Work", tone: "muted" },
];

let count = 0;
for (const img of images) {
  const fullPath = join(publicImages, img.path);
  mkdirSync(dirname(fullPath), { recursive: true });
  const svg = buildSvg({ ...img, seed: img.path });
  writeFileSync(fullPath, svg, "utf8");
  count++;
}

console.log(`Generated ${count} placeholder SVGs in ${publicImages}`);
