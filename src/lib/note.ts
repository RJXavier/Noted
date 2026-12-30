// The note model and its link encoding. A note lives entirely in the URL hash.

export const OCCASIONS = [
  { id: "love", label: "Love", line: "Love you" },
  { id: "thanks", label: "Thank you", line: "Thank you" },
  { id: "birthday", label: "Birthday", line: "Happy birthday" },
  { id: "thinking", label: "Thinking of you", line: "Thinking of you" },
  { id: "sorry", label: "I'm sorry", line: "I'm sorry" },
  { id: "congrats", label: "Congrats", line: "Well done" },
  { id: "just", label: "Just because", line: "Hello" },
  { id: "anniv", label: "Anniversary", line: "Happy anniversary" },
  { id: "missyou", label: "Miss you", line: "Miss you" },
  { id: "getwell", label: "Get well", line: "Get well soon" },
  { id: "luck", label: "Good luck", line: "Good luck" },
  { id: "wedding", label: "Wedding", line: "Just married" },
  { id: "baby", label: "New baby", line: "Hello, little one" },
  { id: "home", label: "New home", line: "Welcome home" },
  { id: "bye", label: "Goodbye", line: "Bon voyage" },
  { id: "holiday", label: "Holidays", line: "Happy holidays" },
  { id: "newyear", label: "New year", line: "Happy new year" },
] as const;

// Light papers only: ink darkens what it lands on, so it would vanish on a dark sheet.
export const PAPERS = [
  { id: "white", label: "Snow", bg: "#FCFCF8" },
  { id: "butter", label: "Butter", bg: "#FCF0C4" },
  { id: "peach", label: "Peach", bg: "#FDDCC3" },
  { id: "blush", label: "Blush", bg: "#FBE1DC" },
  { id: "mint", label: "Mint", bg: "#D9F2E6" },
  { id: "sky", label: "Sky", bg: "#D8EAF8" },
  { id: "kraft", label: "Kraft", bg: "#D7B98E" },
  { id: "lilac", label: "Lilac", bg: "#EADFF7" },
  { id: "lemon", label: "Lemon", bg: "#FBF6A8" },
  { id: "sage", label: "Sage", bg: "#DDE6CF" },
  { id: "shell", label: "Shell", bg: "#F6EBDD" },
  { id: "news", label: "Newsprint", bg: "#E6E3DA" },
  { id: "salmon", label: "Salmon", bg: "#FBC9BB" },
  { id: "sand", label: "Sand", bg: "#E9D5AE" },
] as const;

export const BRIGHTS = [
  { id: "pink", label: "Hot pink", color: "#FF3E96" },
  { id: "orange", label: "Orange", color: "#FF6C2F" },
  { id: "yellow", label: "Yellow", color: "#FFD400" },
  { id: "green", label: "Fresh green", color: "#2FC46C" },
  { id: "aqua", label: "Aqua", color: "#35BFE0" },
  { id: "red", label: "Scarlet", color: "#FF4338" },
  { id: "coral", label: "Coral", color: "#FF8A7A" },
  { id: "lilac", label: "Lilac", color: "#B98AF0" },
  { id: "lime", label: "Lime", color: "#B9DC1E" },
  { id: "gold", label: "Gold", color: "#E0A21A" },
] as const;

// Words always print in the dark ink, so every pair stays readable.
export const DARKS = [
  { id: "blue", label: "Blue", color: "#005CBE" },
  { id: "forest", label: "Forest", color: "#00603F" },
  { id: "plum", label: "Plum", color: "#6B2A9B" },
  { id: "wine", label: "Wine", color: "#9A1238" },
  { id: "black", label: "Black", color: "#25252B" },
  { id: "navy", label: "Navy", color: "#1B2C78" },
  { id: "teal", label: "Deep teal", color: "#005A66" },
  { id: "brown", label: "Chestnut", color: "#6E3514" },
  { id: "violet", label: "Violet", color: "#3F2AA8" },
  { id: "moss", label: "Moss", color: "#40500F" },
] as const;

export const SHAPES = [
  { id: "sun", label: "Circle" },
  { id: "heart", label: "Heart" },
  { id: "star", label: "Star" },
  { id: "stripes", label: "Stripes" },
  { id: "checks", label: "Checks" },
  { id: "hill", label: "Wave" },
  { id: "none", label: "None" },
  { id: "ring", label: "Ring" },
  { id: "half", label: "Half moon" },
  { id: "flower", label: "Flower" },
  { id: "burst", label: "Badge" },
  { id: "blob", label: "Pebble" },
  { id: "arch", label: "Arch" },
  { id: "cloud", label: "Cloud" },
  { id: "diamond", label: "Diamond" },
  { id: "rainbow", label: "Rainbow" },
  { id: "polka", label: "Polka dots" },
  { id: "zigzag", label: "Bunting" },
  { id: "petals", label: "Confetti" },
] as const;

export const DOTS = [
  { id: "big", label: "Big dots" },
  { id: "fine", label: "Small dots" },
  { id: "lines", label: "Lines" },
  { id: "lino", label: "Lino cut" },
] as const;

export const TEXTURES = [
  { id: "plain", label: "Plain" },
  { id: "lined", label: "Lined" },
  { id: "dots", label: "Dotted" },
  { id: "grid", label: "Grid" },
  { id: "fibre", label: "Crumpled" },
  { id: "ledger", label: "Ledger" },
  { id: "diagonal", label: "Diagonal" },
  { id: "speckle", label: "Speckled" },
  { id: "linen", label: "Linen" },
  { id: "music", label: "Music" },
] as const;

export const BORDERS = [
  { id: "none", label: "None" },
  { id: "airmail", label: "Airmail" },
  { id: "scallop", label: "Scallop" },
  { id: "double", label: "Double" },
  { id: "stitch", label: "Stitched" },
  { id: "frame", label: "Thick frame" },
  { id: "beads", label: "Beads" },
  { id: "gingham", label: "Gingham" },
  { id: "corners", label: "Corners" },
  { id: "zig", label: "Zigzag" },
] as const;

export const FONTS = [
  { id: "familjen", label: "Poster", cssVar: "--font-ui", scale: 1.08 },
  { id: "caveat", label: "Handwritten", cssVar: "--font-caveat", scale: 1.45 },
  { id: "kalam", label: "Pen", cssVar: "--font-kalam", scale: 1.12 },
  { id: "patrick", label: "Neat print", cssVar: "--font-patrick", scale: 1.2 },
  { id: "gochi", label: "Marker", cssVar: "--font-gochi", scale: 1.22 },
  { id: "dancing", label: "Script", cssVar: "--font-dancing", scale: 1.3 },
  { id: "shadows", label: "Scribble", cssVar: "--font-shadows", scale: 1.3 },
  { id: "elite", label: "Typewriter", cssVar: "--font-elite", scale: 0.98 },
  { id: "gelasio", label: "Letter", cssVar: "--font-gelasio", scale: 1.0 },
  { id: "bricolage", label: "Bold", cssVar: "--font-bricolage", scale: 1.02 },
  { id: "figtree", label: "Clean", cssVar: "--font-figtree", scale: 1.0 },
  { id: "indie", label: "Round hand", cssVar: "--font-indie", scale: 1.18 },
  { id: "reenie", label: "Quick note", cssVar: "--font-reenie", scale: 1.45 },
  { id: "homemade", label: "Old letter", cssVar: "--font-homemade", scale: 0.92 },
  { id: "sacramento", label: "Fine script", cssVar: "--font-sacramento", scale: 1.6 },
  { id: "satisfy", label: "Brush script", cssVar: "--font-satisfy", scale: 1.25 },
  { id: "covered", label: "Felt tip", cssVar: "--font-covered", scale: 1.4 },
  { id: "architect", label: "Drafting", cssVar: "--font-architect", scale: 1.08 },
  { id: "comic", label: "Comic", cssVar: "--font-comic", scale: 1.1 },
  { id: "fredoka", label: "Soft", cssVar: "--font-fredoka", scale: 1.06 },
  { id: "playfair", label: "Bookish", cssVar: "--font-playfair", scale: 1.0 },
  { id: "courier", label: "Carbon copy", cssVar: "--font-courier", scale: 1.05 },
  { id: "space", label: "Robot", cssVar: "--font-space", scale: 0.88 },
  { id: "pixel", label: "Pixel", cssVar: "--font-pixel", scale: 1.12 },
] as const;

// wide: widest average letter, in ems, so a headline can be sized to fit without measuring it
export const HEADS = [
  { id: "bagel", label: "Bubble", cssVar: "--font-head", wide: 0.6 },
  { id: "anton", label: "Tall", cssVar: "--head-anton", wide: 0.5, lead: 1.1 },
  { id: "bowlby", label: "Heavy", cssVar: "--head-bowlby", wide: 0.78 },
  { id: "titan", label: "Comic", cssVar: "--head-titan", wide: 0.7 },
  { id: "lobster", label: "Diner", cssVar: "--head-lobster", wide: 0.52 },
  { id: "shrikhand", label: "Swash", cssVar: "--head-shrikhand", wide: 0.7 },
  { id: "abril", label: "Elegant", cssVar: "--head-abril", wide: 0.61 },
  { id: "bungee", label: "Street sign", cssVar: "--head-bungee", wide: 0.72 },
  { id: "rye", label: "Western", cssVar: "--head-rye", wide: 0.7 },
  { id: "lime", label: "Cinema", cssVar: "--head-lime", wide: 0.71 },
  { id: "brush", label: "Brush", cssVar: "--head-brush", wide: 0.45 },
  { id: "chewy", label: "Chewy", cssVar: "--head-chewy", wide: 0.5 },
] as const;

export const HEAD_SIZES = [
  { id: "big", label: "Big", of: 1 },
  { id: "mid", label: "Medium", of: 0.72 },
  { id: "low", label: "Small", of: 0.48 },
] as const;

export const HEAD_INKS = [
  { id: "mix", label: "Both inks" },
  { id: "dark", label: "Dark" },
  { id: "bright", label: "Bright" },
] as const;

export const LAYOUTS = [
  { id: "split", label: "Headline top, words bottom" },
  { id: "flip", label: "Words top, headline bottom" },
  { id: "high", label: "All at the top" },
  { id: "mid", label: "All in the middle" },
  { id: "low", label: "All at the bottom" },
] as const;

export const LEADS = [
  { id: "normal", label: "Normal", of: 1.26 },
  { id: "tight", label: "Tight", of: 1.1 },
  { id: "airy", label: "Airy", of: 1.55 },
] as const;

export const FILLS = [
  { id: "solid", label: "Solid" },
  { id: "dots", label: "Dots" },
  { id: "lines", label: "Lines" },
  { id: "checks", label: "Checks" },
] as const;

export const ALIGNS = [
  { id: "left", label: "Left" },
  { id: "center", label: "Centre" },
  { id: "right", label: "Right" },
] as const;

export const SIZES = [
  { id: "s", label: "Small", rem: 1.0 },
  { id: "m", label: "Medium", rem: 1.2 },
  { id: "l", label: "Large", rem: 1.45 },
  { id: "xl", label: "Extra large", rem: 1.75 },
] as const;

export const OPENINGS = [
  { id: "envelope", label: "Just the print" },
  { id: "confetti", label: "Confetti" },
  { id: "petals", label: "Petals" },
  { id: "hearts", label: "Floating hearts" },
  { id: "stars", label: "Stars" },
  { id: "snow", label: "Snow" },
  { id: "leaves", label: "Leaves" },
  { id: "balloons", label: "Balloons" },
] as const;

export const WAYS = [
  { id: "press", label: "Press a button" },
  { id: "rub", label: "Rub the page" },
] as const;

export const EFFECTS = [
  { id: "both", label: "Both inks" },
  { id: "bright", label: "Bright ink" },
  { id: "dark", label: "Dark ink" },
  { id: "solid", label: "Solid shape" },
  { id: "cut", label: "Cut-out" },
  { id: "swap", label: "Inks swapped" },
  { id: "shade", label: "Dark shape" },
] as const;

export type Id<T extends readonly { id: string }[]> = T[number]["id"];

export type Pic = {
  id: string; // sticker id from the library
  x: number; // centre, % of note width (0-100)
  y: number; // centre, % of note height (0-100)
  r: number; // rotation in degrees
  s: number; // size, % of note width
  fx: Id<typeof EFFECTS>;
  flip?: boolean;
};

export type Hex = `#${string}`; // a colour the writer mixed themselves

export type Note = {
  to: string;
  head: string; // big headline; empty means the occasion and their name
  msg: string;
  sign: string; // closing words before their name
  from: string;
  occ: Id<typeof OCCASIONS>;
  paper: Id<typeof PAPERS> | Hex;
  tex: Id<typeof TEXTURES>;
  border: Id<typeof BORDERS>;
  font: Id<typeof FONTS>;
  bright: Id<typeof BRIGHTS> | Hex;
  dark: Id<typeof DARKS> | Hex;
  hfont: Id<typeof HEADS>;
  hsize: Id<typeof HEAD_SIZES>;
  hink: Id<typeof HEAD_INKS>;
  layout: Id<typeof LAYOUTS>;
  lead: Id<typeof LEADS>;
  shape: Id<typeof SHAPES>;
  fill: Id<typeof FILLS>;
  shx: number; // the shape's shift from its usual place, % of note width
  shy: number;
  shs: number; // its size, 100 is as designed
  shr: number; // its turn, in degrees
  dots: Id<typeof DOTS>;
  slip: number; // 0-10: how far the bright layer lands from the dark one
  size: Id<typeof SIZES>;
  align: Id<typeof ALIGNS>;
  open: Id<typeof OPENINGS>;
  how: Id<typeof WAYS>;
  on: string; // YYYY-MM-DD it can first be opened, or empty
  pics: Pic[];
};

export const MAX_PICS = 24;
export const MAX_MSG = 1200;
export const MAX_HEAD = 40;

export const DEFAULT_NOTE: Note = {
  to: "",
  head: "",
  msg: "",
  sign: "",
  from: "",
  occ: "birthday",
  paper: "white",
  tex: "plain",
  border: "none",
  font: "familjen",
  bright: "pink",
  dark: "blue",
  hfont: "bagel",
  hsize: "big",
  hink: "mix",
  layout: "split",
  lead: "normal",
  shape: "none",
  fill: "solid",
  shx: 0,
  shy: 0,
  shs: 100,
  shr: 0,
  dots: "big",
  slip: 3,
  size: "m",
  align: "left",
  open: "envelope",
  how: "press",
  on: "",
  pics: [{ id: "cake", x: 64, y: 55, r: 0, s: 60, fx: "both" }],
};

export const find = <T extends readonly { id: string }[]>(list: T, id: string): T[number] =>
  list.find((x) => x.id === id) ?? list[0];

// ---------- colours ----------
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// 0 is black, 1 is white, weighted the way eyes see it (WCAG)
export function lightness(hex: string): number {
  const [r, g, b] = rgb(hex).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Nudges a home-mixed colour until it can do its job: dark ink dark enough to read, paper light enough to print on.
export function between(hex: string, lo: number, hi: number): string {
  let c = hex;
  for (let i = 0; i < 60 && (lightness(c) < lo || lightness(c) > hi); i++) {
    const to = lightness(c) < lo ? 255 : 0;
    c = "#" + rgb(c).map((v) => Math.round(v + (to - v) * 0.06 + Math.sign(to - v) * 0.5).toString(16).padStart(2, "0")).join("");
  }
  return c;
}

export const brightOf = (n: Note) => n.bright[0] === "#" ? { label: "Bright", color: between(n.bright, 0.22, 0.9) } : find(BRIGHTS, n.bright);
export const darkOf = (n: Note) => n.dark[0] === "#" ? { label: "Dark", color: between(n.dark, 0, 0.075) } : find(DARKS, n.dark);
export const paperOf = (n: Note) => n.paper[0] === "#" ? { label: "Your own", bg: between(n.paper, 0.55, 1) } : find(PAPERS, n.paper);

// The headline, split into the part for each ink: their name (or the last word) prints bright.
export function headline(n: Note): { dark: string; bright: string } {
  const typed = n.head.trim().split(/\s+/).filter(Boolean);
  if (typed.length) return { dark: typed.slice(0, -1).join(" "), bright: typed.at(-1)! };
  const { line } = find(OCCASIONS, n.occ);
  const to = n.to.trim();
  return to ? { dark: `${line},`, bright: ["sorry", "thinking", "missyou"].includes(n.occ) ? to : `${to}!` } : { dark: line, bright: "" };
}

export const headLead = (n: Note): number => {
  const face = find(HEADS, n.hfont);
  return "lead" in face ? face.lead : 0.93; // most of these faces sit best nearly touching
};

// Biggest headline, in % of the note's width, that fits the width and leaves the message its room.
export function headSize(n: Note): number {
  const { dark, bright } = headline(n);
  const words = `${dark} ${bright}`.trim().split(/\s+/);
  const { wide } = find(HEADS, n.hfont);
  const lead = headLead(n);
  const { of } = find(HEAD_SIZES, n.hsize);
  const room = n.msg.length < 180 ? 62 : n.msg.length < 450 ? 40 : 24;
  for (let size = 25; size > 6; size -= 0.5) {
    const width = (w: string) => w.length * size * wide;
    let lines = 1, x = 0;
    for (const w of words) {
      if (x && x + width(w) > 86) { lines++; x = 0; }
      x += width(w) + size * 0.25;
    }
    if (words.every((w) => width(w) <= 86) && (lines + (bright ? 1 : 0)) * size * lead <= room) return size * of;
  }
  return 6 * of;
}

// Names what changed between two notes, so undo can treat a run of typing or one drag as a single step.
// null: nothing changed. "": a step of its own.
export function editKey(a: Note, b: Note): string | null {
  const changed = (Object.keys(b) as (keyof Note)[]).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
  if (!changed.length) return null;
  const [k] = changed;
  if (changed.length > 1) return "";
  // dragging in the colour picker sends a stream of changes; picking a ready-made ink is one
  if ((k === "bright" || k === "dark" || k === "paper") && b[k][0] === "#") return k;
  if (!["to", "head", "msg", "sign", "from", "slip", "shx", "shy", "shs", "shr", "pics"].includes(k)) return "";
  if (k !== "pics") return k;
  const moved = b.pics.flatMap((p, i) => (JSON.stringify(p) !== JSON.stringify(a.pics[i]) ? [i] : []));
  return a.pics.length === b.pics.length && moved.length === 1 ? `pic${moved[0]}` : "";
}

// Midnight on that day wherever the reader is, or null if it isn't a real date.
export function opensAt(on: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(on);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
}

// ---------- link encoding ----------
// Short keys keep links compact. Pictures travel as tuples.

function toB64Url(bytes: Uint8Array) {
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function fromB64Url(s: string) {
  const b64 = s.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

const round = (v: number) => Math.round(v * 10) / 10;

export function encodeNote(n: Note): string {
  const packed = {
    v: 2,
    t: n.to, m: n.msg, f: n.from, o: n.occ, p: n.paper, x: n.tex, b: n.border,
    fn: n.font, z: n.size, a: ALIGNS.findIndex((x) => x.id === n.align), op: n.open,
    h: n.head, ib: n.bright, id: n.dark, sh: n.shape, d: n.dots, w: n.slip, hw: n.how, on: n.on,
    hf: n.hfont, hs: n.hsize, hi: n.hink, ly: n.layout, le: n.lead, sg: n.sign,
    sf: n.fill, sp: [n.shx, n.shy, n.shs, n.shr],
    pc: n.pics.map((p) => [p.id, round(p.x), round(p.y), Math.round(p.r), round(p.s), p.fx, ...(p.flip ? [1] : [])]),
  };
  return toB64Url(new TextEncoder().encode(JSON.stringify(packed)));
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");
const num = (v: unknown, lo: number, hi: number, d: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d;
const pick = <T extends readonly { id: string }[]>(list: T, v: unknown): T[number]["id"] =>
  (list.some((x) => x.id === v) ? v : list[0].id) as T[number]["id"];

const tint = <T extends readonly { id: string }[]>(list: T, v: unknown): T[number]["id"] | Hex =>
  typeof v === "string" && /^#[0-9a-f]{6}$/i.test(v) ? (v as Hex) : pick(list, v);

export function decodeNote(hash: string, validSticker: (id: string) => boolean): Note | null {
  try {
    const raw = JSON.parse(new TextDecoder().decode(fromB64Url(hash)));
    if (!raw || typeof raw !== "object") return null;
    const pics: Pic[] = Array.isArray(raw.pc)
      ? raw.pc.slice(0, MAX_PICS).flatMap((p: unknown[]) => {
          if (!Array.isArray(p) || !validSticker(String(p[0]))) return [];
          return [{
            id: String(p[0]),
            x: num(p[1], 0, 100, 50), y: num(p[2], 0, 100, 50),
            r: num(p[3], -180, 180, 0), s: num(p[4], 6, 90, 20),
            fx: pick(EFFECTS, p[5]),
            ...(p[6] ? { flip: true } : {}),
          }];
        })
      : [];
    const at: unknown[] = Array.isArray(raw.sp) ? raw.sp : [];
    const n: Note = {
      to: str(raw.t, 60), msg: str(raw.m, MAX_MSG), from: str(raw.f, 60),
      occ: pick(OCCASIONS, raw.o), paper: tint(PAPERS, raw.p), tex: pick(TEXTURES, raw.x),
      border: pick(BORDERS, raw.b), font: pick(FONTS, raw.fn), head: str(raw.h, MAX_HEAD),
      bright: tint(BRIGHTS, raw.ib), dark: tint(DARKS, raw.id), shape: pick(SHAPES, raw.sh), dots: pick(DOTS, raw.d), slip: Math.round(num(raw.w, 0, 10, 3)),
      size: pick(SIZES, raw.z), align: (ALIGNS[raw.a as number] ?? ALIGNS[0]).id, sign: str(raw.sg, MAX_HEAD),
      hfont: pick(HEADS, raw.hf), hsize: pick(HEAD_SIZES, raw.hs), hink: pick(HEAD_INKS, raw.hi), layout: pick(LAYOUTS, raw.ly), lead: pick(LEADS, raw.le),
      fill: pick(FILLS, raw.sf), shx: num(at[0], -60, 60, 0), shy: num(at[1], -60, 60, 0), shs: num(at[2], 20, 200, 100), shr: num(at[3], -180, 180, 0),
      open: pick(OPENINGS, raw.op), how: pick(WAYS, raw.hw), on: opensAt(str(raw.on, 10)) ? raw.on : "", pics,
    };
    return n.msg.trim() ? n : null;
  } catch {
    return null;
  }
}
