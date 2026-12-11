/**
 * Build-time "constellation" generator for the banner and for list thumbnails
 * that have no cover image. It echoes the star-field hero of the digital garden:
 * dots for ideas, faint curved lines for the links between them. Seeded, so the
 * same seed always draws the same picture and builds stay reproducible.
 */

export interface Star {
  x: number;
  y: number;
  r: number;
  /** "dim" (most), "moss" (a few), "bloom" (rare, marigold with a halo). */
  tone: "dim" | "moss" | "bloom";
}

export interface Link {
  d: string;
  /** Links touching a bloom star are drawn a little brighter. */
  strong: boolean;
}

export interface Constellation {
  width: number;
  height: number;
  stars: Star[];
  links: Link[];
}

/** Tiny deterministic PRNG (mulberry32). */
function prng(seed: number): () => number {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Stable 32-bit hash of a string (FNV-1a). */
export function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

interface Options {
  seed: string;
  width: number;
  height: number;
  /** Roughly how many stars to place. */
  count: number;
  /** Base radius of a dim star, in viewBox units. */
  size?: number;
  /** Share of cells left empty, for an organic look. */
  gaps?: number;
  /** How many neighbours each star links to (at most). */
  degree?: number;
}

const round = (n: number) => Math.round(n * 10) / 10;

export function constellation({
  seed,
  width,
  height,
  count,
  size = 2,
  gaps = 0.28,
  degree = 2,
}: Options): Constellation {
  const rand = prng(hash(seed));

  // Jittered grid: even coverage without the regularity of a lattice.
  const cols = Math.max(2, Math.round(Math.sqrt((count * width) / height)));
  const rows = Math.max(2, Math.round(count / cols));
  const cw = width / cols;
  const ch = height / rows;
  const stars: Star[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (rand() < gaps) continue;
      const roll = rand();
      const tone: Star["tone"] = roll < 0.06 ? "bloom" : roll < 0.22 ? "moss" : "dim";
      const scale = tone === "bloom" ? 1.9 : tone === "moss" ? 1.45 : 0.7 + rand() * 0.6;
      stars.push({
        x: round(col * cw + cw * (0.15 + rand() * 0.7)),
        y: round(row * ch + ch * (0.15 + rand() * 0.7)),
        r: round(size * scale),
        tone,
      });
    }
  }

  // Link each star to its nearest neighbours, as gentle arcs.
  const seen = new Set<string>();
  const links: Link[] = [];
  const reach = Math.hypot(cw, ch) * 1.35;
  stars.forEach((a, i) => {
    const nearest = stars
      .map((b, j) => ({ j, dist: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter(({ j, dist }) => j !== i && dist < reach)
      .sort((p, q) => p.dist - q.dist)
      .slice(0, 1 + Math.floor(rand() * degree));
    for (const { j } of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const b = stars[j];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const bend = (rand() - 0.5) * 0.35;
      const cx = round(mx - (b.y - a.y) * bend);
      const cy = round(my + (b.x - a.x) * bend);
      links.push({
        d: `M${a.x} ${a.y}Q${cx} ${cy} ${b.x} ${b.y}`,
        strong: a.tone === "bloom" || b.tone === "bloom",
      });
    }
  });

  return { width, height, stars, links };
}

/** One of three garden accents, picked from a seed, for thumbnail variety. */
export function accentFor(seed: string): "moss" | "marigold" | "clay" {
  const accents = ["moss", "moss", "marigold", "clay"] as const;
  return accents[hash(`${seed}:accent`) % accents.length];
}
