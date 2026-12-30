// Ready-made looks. A look changes everything about a note except its words, occasion, and when and how it opens.
import { BRIGHTS, DARKS, DEFAULT_NOTE, DOTS, FILLS, FONTS, HEADS, LAYOUTS, Note, OPENINGS, PAPERS, Pic, SHAPES } from "./note";
import { CATEGORIES, STICKERS } from "./stickers";

type Words = "to" | "head" | "msg" | "sign" | "from" | "occ" | "how" | "on";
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
const { to, head, msg, sign, from, occ, how, on, ...base } = DEFAULT_NOTE;
const design = (id: string, label: string, mood: Mood, look: Partial<Look>) => ({ id, label, mood, look: { ...base, ...look } as Look });

// Vary the arrangement as well as the picture: a shape behind one picture, right of centre, is already taken (Slow Sunday, Bouquet).
export const DESIGNS = [
  design("cake", "Big cake", "party", { open: "confetti" }),
  design("rose", "Single rose", "love", { paper: "blush", bright: "orange", dark: "wine", shape: "none", open: "petals", font: "gelasio", hsize: "mid", layout: "low", pics: [pic("rose", 62, 30, 12, 72)] }),
  design("sunday", "Slow Sunday", "calm", { paper: "butter", bright: "orange", dark: "forest", shape: "checks", font: "elite", pics: [pic("coffee", 70, 52, -6, 48, "cut")] }),
  design("teddy", "Bear hug", "love", { paper: "shell", bright: "coral", dark: "brown", shape: "none", font: "fredoka", hfont: "chewy", hsize: "mid", dots: "lino", layout: "low", align: "center", open: "hearts", pics: [pic("teddy", 50, 29, 0, 66)] }),
  design("moon", "Night shift", "calm", { bright: "yellow", dark: "plum", shape: "none", slip: 5, open: "stars", hsize: "mid", layout: "low", pics: [pic("moon", 78, 22, 8, 84), pic("star", 16, 14, -12, 16, "solid"), pic("star", 30, 42, 10, 10, "solid")] }),
  design("pinata", "Party poppers", "party", { bright: "red", dark: "navy", paper: "lemon", shape: "none", hfont: "bowlby", hsize: "mid", dots: "lino", slip: 5, layout: "mid", align: "center", open: "confetti", pics: [pic("party-hat", 15, 12, 0, 32), pic("party-hat", 85, 12, 0, 32, "both", true), pic("party-hat", 15, 89, 0, 32), pic("party-hat", 85, 89, 0, 32, "both", true)] }),
  design("bloom", "In bloom", "nature", { paper: "mint", bright: "pink", dark: "forest", shape: "none", open: "petals", font: "patrick", pics: [pic("sunflower", 72, 54, 6, 46), pic("tulip", 42, 60, -8, 32), pic("bee", 26, 48, 10, 15, "dark")] }),
  design("fox", "Clever fox", "fun", { bright: "orange", dark: "teal", paper: "shell", shape: "none", hfont: "chewy", hsize: "mid", font: "architect", dots: "lines", layout: "high", pics: [pic("fox", 62, 76, 0, 80)] }),
  design("hooray", "Star", "party", { bright: "yellow", shape: "star", shx: -18, shs: 135, hink: "dark", open: "confetti", slip: 6, layout: "mid", align: "center", pics: [] }),
  design("cherry", "Cherry on top", "bold", { bright: "red", dark: "forest", shape: "none", hfont: "abril", font: "playfair", dots: "lino", layout: "flip", pics: [pic("cherries", 58, 46, -6, 74)] }),
  design("purr", "Good cat", "fun", { paper: "sky", bright: "orange", shape: "stripes", shy: 34, hsize: "mid", font: "gochi", layout: "high", pics: [pic("cat", 72, 78, 0, 62, "cut")] }),
  design("bouquet", "Bouquet", "love", { paper: "lilac", bright: "pink", dark: "violet", shape: "arch", shy: -14, hsize: "mid", hfont: "shrikhand", font: "satisfy", dots: "fine", open: "petals", pics: [pic("bouquet", 67, 45, 8, 56)] }),
  design("far", "Far away", "calm", { bright: "aqua", dark: "black", shape: "none", border: "airmail", font: "elite", dots: "fine", hsize: "mid", layout: "low", pics: [pic("plane", 74, 20, 0, 34), pic("cloud", 24, 24, 0, 26, "bright"), pic("cloud", 50, 42, 0, 18, "bright")] }),
  design("sail", "Plain sailing", "nature", { bright: "aqua", dark: "navy", paper: "shell", shape: "hill", shy: 48, shs: 135, hfont: "titan", hsize: "mid", dots: "lines", layout: "high", pics: [pic("sailboat", 62, 72, -4, 46)] }),
  design("berry", "Berry sweet", "bold", { bright: "pink", dark: "forest", shape: "none", open: "hearts", slip: 5, pics: [pic("strawberry", 34, 56, -14, 36), pic("strawberry", 70, 53, 10, 48)] }),
  design("rocket", "To the moon", "fun", { bright: "lime", dark: "violet", shape: "none", hfont: "bungee", hsize: "mid", font: "space", dots: "lino", layout: "low", open: "stars", pics: [pic("rocket", 56, 27, 0, 62), pic("star", 14, 14, 0, 12, "solid"), pic("star", 90, 44, 14, 9, "solid")] }),
  design("hearts", "Row of hearts", "love", { paper: "peach", bright: "pink", dark: "plum", shape: "none", open: "hearts", font: "caveat", pics: [pic("heart", 11, 57, -10, 18), pic("heart", 30, 57, 6, 18, "swap"), pic("heart", 49, 57, -4, 18), pic("heart", 68, 57, 8, 18, "swap"), pic("heart", 87, 57, -6, 18)] }),
  design("letterhead", "Plain letter", "calm", { paper: "sand", bright: "coral", dark: "brown", shape: "none", hfont: "abril", hsize: "low", font: "gelasio", layout: "high", border: "corners", dots: "fine", pics: [pic("dove", 72, 80, 0, 34)] }),
  design("fizz", "Fizz", "party", { bright: "gold", dark: "forest", paper: "shell", shape: "none", hfont: "lime", hsize: "mid", dots: "lino", align: "right", open: "confetti", pics: [pic("fizz", 28, 54, -8, 66)] }),
  design("deco", "Picture house", "bold", { bright: "gold", dark: "black", shape: "none", hfont: "lime", font: "playfair", hsize: "mid", border: "frame", dots: "lines", layout: "mid", align: "center", pics: [pic("crown", 50, 15, 0, 28)] }),
  design("mushroom", "Forest floor", "nature", { bright: "red", dark: "moss", paper: "sage", shape: "none", hfont: "chewy", font: "indie", dots: "lino", open: "leaves", pics: [pic("mushroom", 68, 52, 6, 48), pic("mushroom", 38, 61, -10, 24, "both", true), pic("ladybird", 20, 52, 30, 12)] }),
  design("chick", "Three chicks", "fun", { bright: "yellow", dark: "teal", paper: "lemon", shape: "none", font: "fredoka", dots: "fine", layout: "high", hsize: "mid", open: "balloons", pics: [pic("chick", 26, 89, 0, 20), pic("chick", 48, 89, 0, 20), pic("chick", 80, 86, 0, 30, "both", true)] }),
  design("arrow", "Struck", "love", { bright: "red", dark: "wine", shape: "none", hfont: "anton", hsize: "mid", font: "courier", dots: "lines", layout: "flip", open: "hearts", pics: [pic("heart-arrow", 54, 54, 0, 66)] }),
  design("whale", "Whale", "nature", { bright: "aqua", dark: "blue", shape: "none", hfont: "titan", hsize: "mid", dots: "fine", layout: "high", pics: [pic("whale", 54, 80, 0, 90)] }),
  design("western", "Howdy", "bold", { bright: "orange", dark: "brown", paper: "sand", shape: "none", hfont: "rye", font: "elite", border: "double", align: "center", dots: "lines", pics: [pic("cactus", 50, 55, 0, 44)] }),
  design("candle", "Three candles", "calm", { bright: "gold", dark: "plum", paper: "lilac", shape: "none", font: "sacramento", hfont: "shrikhand", hsize: "mid", dots: "fine", layout: "high", align: "center", border: "double", pics: [pic("candle", 24, 80, 0, 24), pic("candle", 50, 78, 0, 30), pic("candle", 76, 80, 0, 24)] }),
  design("disco", "Guitar", "party", { bright: "lilac", dark: "violet", shape: "none", hfont: "bungee", font: "bricolage", slip: 8, open: "confetti", pics: [pic("guitar", 56, 52, 10, 90, "bright")] }),
  design("diner", "Diner menu", "fun", { bright: "red", dark: "teal", paper: "shell", shape: "checks", shy: -11, hfont: "lobster", hsize: "mid", font: "courier", border: "gingham", dots: "lino", pics: [pic("doughnut", 20, 47, 0, 27, "cut"), pic("doughnut", 50, 47, 40, 27, "cut"), pic("doughnut", 80, 47, 80, 27, "cut")] }),
  design("peaks", "High up", "nature", { bright: "coral", dark: "navy", paper: "sky", shape: "sun", shx: 12, shy: 6, shs: 55, hfont: "anton", hsize: "mid", dots: "lines", layout: "high", open: "snow", pics: [pic("mountain", 50, 82, 0, 90)] }),
  design("kiss", "Kiss", "bold", { bright: "pink", dark: "wine", shape: "none", hfont: "shrikhand", hink: "dark", dots: "big", layout: "low", open: "hearts", pics: [pic("kiss", 50, 27, -8, 78, "bright")] }),
  design("rain", "Rainy day", "calm", { bright: "aqua", dark: "navy", paper: "sky", tex: "diagonal", shape: "cloud", shy: -42, hsize: "mid", layout: "low", hfont: "brush", font: "covered", dots: "lines", pics: [pic("umbrella", 68, 25, 6, 38)] }),
  design("snow", "Snowed in", "nature", { bright: "aqua", dark: "forest", shape: "none", hfont: "titan", tex: "speckle", dots: "lino", open: "snow", pics: [pic("tree", 72, 54, 0, 48), pic("snowman", 40, 60, 0, 32, "both", true)] }),
  design("owl", "Up late", "fun", { bright: "gold", dark: "violet", shape: "none", hfont: "bowlby", hsize: "mid", dots: "lines", layout: "low", align: "center", open: "stars", pics: [pic("owl", 50, 28, 0, 60)] }),
  design("trophy", "Best ever", "bold", { bright: "yellow", dark: "black", shape: "burst", shx: -17, shy: -28, shs: 82, hink: "dark", align: "center", hfont: "anton", hsize: "mid", dots: "big", layout: "low", open: "stars", pics: [pic("trophy", 50, 34, 0, 36)] }),
  design("butterflies", "Butterflies", "love", { bright: "lilac", dark: "teal", paper: "mint", shape: "none", hfont: "brush", hsize: "mid", font: "reenie", dots: "fine", pics: [pic("butterfly", 68, 41, 14, 44), pic("butterfly", 30, 47, -18, 26, "swap", true), pic("butterfly", 88, 60, 30, 16, "bright")] }),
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
