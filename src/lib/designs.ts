// Ready-made looks. A look changes everything about a note except its words and occasion.
import { BRIGHTS, DARKS, DEFAULT_NOTE, DOTS, FILLS, FONTS, HEADS, LAYOUTS, Note, OPENINGS, PAPERS, Pic, SHAPES } from "./note";
import { CATEGORIES, STICKERS } from "./stickers";

type Words = "to" | "head" | "msg" | "sign" | "from" | "occ";
export type Look = Omit<Note, Words>;

export const MOODS = [
  { id: "love", label: "Love" },
  { id: "party", label: "Party" },
  { id: "calm", label: "Calm" },
  { id: "nature", label: "Nature" },
  { id: "fun", label: "Silly" },
  { id: "bold", label: "Bold" },
] as const;
type Mood = (typeof MOODS)[number]["id"];

const pic = (id: string, x: number, y: number, r: number, s: number, fx: Pic["fx"] = "both", flip?: boolean): Pic =>
  ({ id, x, y, r, s, fx, ...(flip ? { flip } : {}) });
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { to, head, msg, sign, from, occ, ...base } = DEFAULT_NOTE;
const design = (id: string, label: string, mood: Mood, look: Partial<Look>) => ({ id, label, mood, look: { ...base, ...look } as Look });

// With the usual layout the picture sits right of centre, between the headline and the message.
export const DESIGNS = [
  design("cake", "Big cake", "party", { open: "confetti" }),
  design("rose", "Single rose", "love", { paper: "blush", bright: "orange", dark: "wine", shape: "heart", open: "petals", font: "gelasio", pics: [pic("rose", 68, 54, 10, 54)] }),
  design("sunday", "Slow Sunday", "calm", { paper: "butter", bright: "orange", dark: "forest", shape: "checks", font: "elite", pics: [pic("coffee", 70, 52, -6, 48, "cut")] }),
  design("teddy", "Bear hug", "love", { paper: "shell", bright: "coral", dark: "brown", shape: "blob", font: "fredoka", hfont: "chewy", dots: "lino", open: "hearts", pics: [pic("teddy", 67, 54, 6, 54)] }),
  design("moon", "Night shift", "calm", { bright: "yellow", dark: "plum", shape: "hill", slip: 5, open: "stars", pics: [pic("moon", 70, 50, 8, 44), pic("star", 30, 60, -12, 18, "solid")] }),
  design("pinata", "Loud party", "party", { bright: "red", dark: "navy", paper: "lemon", shape: "burst", hfont: "bowlby", dots: "lino", slip: 5, open: "confetti", pics: [pic("party-hat", 67, 56, 0, 48)] }),
  design("bloom", "In bloom", "nature", { paper: "mint", bright: "pink", dark: "forest", shape: "none", open: "petals", font: "patrick", pics: [pic("sunflower", 72, 54, 6, 46), pic("tulip", 42, 60, -8, 32), pic("bee", 26, 48, 10, 15, "dark")] }),
  design("fox", "Clever fox", "fun", { bright: "orange", dark: "teal", paper: "shell", shape: "arch", hfont: "chewy", font: "architect", dots: "lines", pics: [pic("fox", 67, 56, 0, 50)] }),
  design("hooray", "Hooray", "party", { bright: "yellow", shape: "star", open: "confetti", slip: 6, pics: [pic("party-hat", 66, 56, 0, 50)] }),
  design("cherry", "Cherry on top", "bold", { bright: "red", dark: "forest", shape: "none", hfont: "abril", font: "playfair", dots: "lino", layout: "flip", pics: [pic("cherries", 58, 46, -6, 74)] }),
  design("purr", "Good cat", "fun", { paper: "sky", bright: "orange", shape: "stripes", font: "gochi", pics: [pic("cat", 68, 54, 6, 48, "cut")] }),
  design("bouquet", "Bouquet", "love", { paper: "lilac", bright: "pink", dark: "violet", shape: "arch", hfont: "shrikhand", font: "satisfy", dots: "fine", open: "petals", pics: [pic("bouquet", 67, 55, 8, 56)] }),
  design("far", "Far away", "calm", { bright: "aqua", dark: "black", border: "airmail", font: "elite", dots: "fine", pics: [pic("plane", 68, 54, 0, 46), pic("cloud", 32, 60, 0, 24, "dark")] }),
  design("sail", "Plain sailing", "nature", { bright: "aqua", dark: "navy", paper: "shell", shape: "ring", hfont: "titan", dots: "lines", pics: [pic("sailboat", 67, 54, -4, 48)] }),
  design("berry", "Berry sweet", "bold", { bright: "pink", dark: "forest", shape: "none", open: "hearts", slip: 5, pics: [pic("strawberry", 34, 56, -14, 36), pic("strawberry", 70, 53, 10, 48)] }),
  design("rocket", "To the moon", "fun", { bright: "lime", dark: "violet", shape: "zigzag", hfont: "bungee", font: "space", dots: "lino", open: "stars", pics: [pic("rocket", 68, 53, 0, 50, "cut")] }),
  design("hearts", "Two hearts", "love", { paper: "peach", bright: "pink", dark: "plum", shape: "hill", open: "hearts", font: "caveat", pics: [pic("two-hearts", 67, 53, 6, 50)] }),
  design("letterhead", "Quiet letter", "calm", { paper: "sand", bright: "coral", dark: "brown", shape: "none", hfont: "abril", hsize: "low", font: "gelasio", layout: "high", border: "corners", dots: "fine", pics: [pic("dove", 72, 80, 0, 34)] }),
  design("fizz", "Pop the cork", "party", { bright: "gold", dark: "forest", paper: "shell", shape: "arch", hfont: "lime", dots: "lino", open: "confetti", pics: [pic("fizz", 68, 54, 8, 54, "cut")] }),
  design("deco", "Night at the pictures", "bold", { bright: "gold", dark: "black", shape: "half", shs: 130, hfont: "lime", font: "playfair", border: "frame", dots: "lines", pics: [pic("crown", 66, 50, 0, 40)] }),
  design("mushroom", "Forest floor", "nature", { bright: "red", dark: "moss", paper: "sage", shape: "none", hfont: "chewy", font: "indie", dots: "lino", open: "leaves", pics: [pic("mushroom", 68, 52, 6, 48), pic("mushroom", 38, 61, -10, 24, "both", true), pic("ladybird", 20, 52, 30, 12)] }),
  design("chick", "Hello, little one", "fun", { bright: "yellow", dark: "teal", paper: "lemon", shape: "flower", font: "fredoka", dots: "fine", open: "balloons", pics: [pic("chick", 67, 55, 0, 46)] }),
  design("arrow", "Struck", "love", { bright: "red", dark: "wine", shape: "none", hfont: "anton", font: "courier", dots: "lines", layout: "flip", open: "hearts", pics: [pic("heart-arrow", 50, 46, 0, 80)] }),
  design("whale", "Big whale", "nature", { bright: "aqua", dark: "blue", shape: "hill", fill: "lines", shy: 8, hfont: "titan", dots: "fine", pics: [pic("whale", 64, 52, 0, 58)] }),
  design("western", "Howdy", "bold", { bright: "orange", dark: "brown", paper: "sand", shape: "none", hfont: "rye", font: "elite", border: "double", align: "center", dots: "lines", pics: [pic("cactus", 50, 55, 0, 44)] }),
  design("candle", "Thinking of you", "calm", { bright: "gold", dark: "plum", paper: "lilac", shape: "sun", fill: "dots", font: "sacramento", hfont: "shrikhand", hsize: "mid", dots: "fine", pics: [pic("candle", 68, 52, 0, 46)] }),
  design("disco", "Loud music", "party", { bright: "lilac", dark: "violet", shape: "petals", hfont: "bungee", font: "bricolage", slip: 8, open: "confetti", pics: [pic("guitar", 66, 54, 14, 58), pic("music", 24, 58, -10, 18, "dark")] }),
  design("diner", "Diner menu", "fun", { bright: "red", dark: "teal", paper: "shell", shape: "checks", hfont: "lobster", font: "courier", border: "gingham", dots: "lino", pics: [pic("doughnut", 69, 53, 0, 42, "cut")] }),
  design("peaks", "High up", "nature", { bright: "coral", dark: "navy", paper: "sky", shape: "sun", shx: -14, shs: 80, hfont: "anton", dots: "lines", open: "snow", pics: [pic("mountain", 60, 58, 0, 74)] }),
  design("kiss", "Big kiss", "bold", { bright: "pink", dark: "wine", shape: "none", hfont: "shrikhand", hink: "dark", dots: "big", layout: "low", open: "hearts", pics: [pic("kiss", 50, 27, -8, 78, "bright")] }),
  design("rain", "Rainy day", "calm", { bright: "aqua", dark: "navy", paper: "sky", tex: "diagonal", shape: "cloud", hfont: "brush", font: "covered", dots: "lines", pics: [pic("umbrella", 68, 56, 6, 48)] }),
  design("snow", "Snowed in", "nature", { bright: "aqua", dark: "forest", shape: "none", hfont: "titan", tex: "speckle", dots: "lino", open: "snow", pics: [pic("tree", 72, 54, 0, 48), pic("snowman", 40, 60, 0, 32, "both", true)] }),
  design("owl", "Up late", "fun", { bright: "gold", dark: "violet", shape: "diamond", shs: 115, hfont: "bowlby", hsize: "mid", dots: "lines", open: "stars", pics: [pic("owl", 67, 54, 0, 48)] }),
  design("trophy", "Best ever", "bold", { bright: "yellow", dark: "black", shape: "burst", shx: -4, align: "center", hfont: "anton", dots: "big", open: "stars", pics: [pic("trophy", 63, 56, 0, 46)] }),
  design("butterflies", "Butterflies", "love", { bright: "lilac", dark: "teal", paper: "mint", shape: "none", hfont: "brush", font: "reenie", dots: "fine", pics: [pic("butterfly", 70, 48, 14, 44), pic("butterfly", 36, 58, -18, 26, "swap", true), pic("butterfly", 84, 68, 30, 16, "bright")] }),
  design("rainbow", "After the rain", "party", { bright: "coral", dark: "blue", shape: "rainbow", shs: 120, shx: -6, dots: "big", pics: [pic("cloud", 40, 64, 0, 28), pic("cloud", 88, 64, 0, 28, "both", true)] }),
];

const any = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export const newInks = () => ({ bright: any(BRIGHTS).id, dark: any(DARKS).id, paper: any(PAPERS).id });

// Mixes random inks, paper, shape and lettering with a design's arrangement, using pictures from one set.
export function surprise(): Look {
  const { look } = any(DESIGNS);
  const cat = any(CATEGORIES).id;
  const set = STICKERS.filter((s) => s.cat === cat);
  const from = Math.floor(Math.random() * set.length);
  return {
    ...look, ...newInks(),
    shape: any(SHAPES).id, fill: any(FILLS).id, font: any(FONTS).id, hfont: any(HEADS).id, dots: any(DOTS).id, open: any(OPENINGS).id,
    layout: look.layout === "split" ? any(LAYOUTS.slice(0, 2)).id : look.layout,
    slip: Math.floor(Math.random() * 7),
    pics: look.pics.map((p, i) => ({ ...p, id: set[(from + i) % set.length].id })),
  };
}
