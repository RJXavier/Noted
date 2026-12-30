// Run: npm test. The note lives in the link, so encode/decode must round-trip and reject junk.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_NOTE, HEADS, between, lightness, Note, OCCASIONS, decodeNote, editKey, encodeNote, headSize, headline } from "../note";
import { DESIGNS, surprise } from "../designs";
import { isSticker } from "../stickers";

const note: Note = {
  ...DEFAULT_NOTE,
  to: "Mom", msg: "Thank you ❤ for everything\n\nSee you Sunday", from: "Alex",
  occ: "birthday", paper: "mint", font: "dancing", border: "airmail", bright: "yellow", dark: "plum", shape: "star", dots: "fine", slip: 7, sign: "Love,", hfont: "anton", hsize: "mid", hink: "dark", layout: "flip", lead: "airy", fill: "dots", shx: -12, shy: 8, shs: 140, shr: 45,
  pics: [{ id: "cake", x: 75.3, y: 80, r: -15, s: 22, fx: "cut" }],
};

test("a note survives the link", () => {
  assert.deepEqual(decodeNote(encodeNote(note), isSticker), note);
});

test("bad links and unknown pictures are rejected", () => {
  assert.equal(decodeNote("not-a-note", isSticker), null);
  const withJunk = decodeNote(encodeNote({ ...note, pics: [...note.pics, { ...note.pics[0], id: "nope" }] }), isSticker);
  assert.equal(withJunk?.pics.length, 1);
});

test("every ready-made look and surprise survives the link", () => {
  for (const look of [...DESIGNS.map((d) => d.look), ...Array.from({ length: 50 }, surprise)]) {
    const n = { ...note, ...look };
    assert.deepEqual(decodeNote(encodeNote(n), isSticker), n);
  }
});

test("undo groups typing and dragging, and keeps other edits apart", () => {
  assert.equal(editKey(note, { ...note }), null);
  assert.equal(editKey(note, { ...note, msg: "x" }), "msg");
  assert.equal(editKey(note, { ...note, pics: [{ ...note.pics[0], x: 1 }] }), "pic0");
  assert.equal(editKey(note, { ...note, pics: [] }), "");
  assert.equal(editKey(note, { ...note, paper: "sky" }), "");
});

test("the headline uses the occasion and name, or your own words", () => {
  assert.deepEqual(headline(note), { dark: "Happy birthday,", bright: "Mom!" });
  assert.deepEqual(headline({ ...note, occ: "sorry" }), { dark: "I'm sorry,", bright: "Mom" });
  assert.deepEqual(headline({ ...note, head: "Happy 81, Nan!" }), { dark: "Happy 81,", bright: "Nan!" });
  assert.deepEqual(headline({ ...note, to: "" }), { dark: "Happy birthday", bright: "" });
});

test("the headline always fits the width", () => {
  for (const o of OCCASIONS) for (const to of ["", "Jo", "Grandma Josephine", "W".repeat(20)]) {
    const n = { ...note, occ: o.id, to };
    const { dark, bright } = headline(n);
    const longest = Math.max(...`${dark} ${bright}`.split(" ").map((w) => w.length));
    assert.ok(headSize(n) * 0.6 * longest <= 86, `${o.id} ${to}`);
  }
});

test("a link from before two inks still opens", () => {
  const old = Buffer.from(JSON.stringify({ v: 2, t: "Sam", m: "Hi", f: "Jo", o: "love", p: "midnight", x: "plain", b: "none", fn: "caveat", i: "red", z: "m", a: 0, op: "hearts", se: "heart", pc: [["cake", 50, 50, 0, 20, "foil"]] })).toString("base64url");
  const n = decodeNote(old, isSticker)!;
  assert.equal(n.msg, "Hi");
  assert.equal(n.paper, "white");
  assert.equal(n.pics[0].fx, "both");
  assert.equal(n.slip, 3);
});

test("every option, a mixed colour and a flipped picture survive the link", () => {
  const n: Note = { ...note, align: "right", bright: "#12ab9f", paper: "#fff0aa", pics: [{ ...note.pics[0], flip: true }] };
  assert.deepEqual(decodeNote(encodeNote(n), isSticker), n);
  const bad = decodeNote(encodeNote({ ...note, dark: "#12;} x" as Note["dark"] }), isSticker)!;
  assert.equal(bad.dark, "blue");
});

test("mixed colours are nudged until they work", () => {
  for (const c of ["#000000", "#ffffff", "#ffff00", "#0000ff", "#808080"]) {
    assert.ok(lightness(between(c, 0, 0.075)) <= 0.075, `dark ${c}`);
    assert.ok(lightness(between(c, 0.55, 1)) >= 0.55, `paper ${c}`);
  }
  assert.equal(between("#ff3e96", 0.22, 0.9), "#ff3e96");
});

test("every headline face can fit a long name", () => {
  for (const h of HEADS) assert.ok(headSize({ ...note, to: "Grandma Josephine", hfont: h.id }) >= 3, h.id);
});
