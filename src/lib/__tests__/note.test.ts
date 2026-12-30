// Run: npm test. The note lives in the link, so encode/decode must round-trip and reject junk.
import { tidy, typedHtml } from "../caret";
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_NOTE, HEADS, between, lightness, Note, OCCASIONS, decodeNote, editKey, encodeNote, headSize, headline, opensAt } from "../note";
import { DESIGNS, surprise } from "../designs";
import { isSticker } from "../stickers";
import { loadNotes, removeNote, replyTo, saveNote } from "../shelf";

const note: Note = {
  ...DEFAULT_NOTE,
  to: "Mom", msg: "Thank you ❤ for everything\n\nSee you Sunday", from: "Alex",
  occ: "birthday", paper: "mint", font: "dancing", border: "airmail", bright: "yellow", dark: "plum", shape: "star", dots: "fine", slip: 7, sign: "Love,", hfont: "anton", hsize: "mid", hink: "dark", layout: "flip", lead: "airy", fill: "dots", shx: -12, shy: 8, shs: 140, shr: 45, how: "rub", on: "2027-02-14",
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

test("an opening date must be a real day", () => {
  assert.equal(opensAt("2027-02-14")?.getDate(), 14);
  for (const bad of ["", "2027-02-30", "2027-13-01", "tomorrow"]) assert.equal(opensAt(bad), null, bad);
  assert.equal(decodeNote(encodeNote({ ...note, on: "2027-02-30" }), isSticker)!.on, "");
});

test("a reply swaps the names and keeps the design", () => {
  const r = replyTo(note);
  assert.deepEqual([r.to, r.from, r.msg, r.on, r.paper], ["Alex", "Mom", "", "", "mint"]);
});

test("notes are kept, changed and deleted, and the old draft is brought along", () => {
  const box = new Map<string, string>();
  Object.assign(globalThis, { localStorage: { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => box.set(k, v) } });
  assert.deepEqual(loadNotes(), []);
  box.set("little-notes:draft", JSON.stringify(note));
  assert.deepEqual(loadNotes()[0].note, note);
  saveNote({ id: "b", at: Date.now() + 5, note: { ...note, to: "Jo" } });
  assert.deepEqual(loadNotes().map((s) => s.note.to), ["Jo", "Mom"]);
  saveNote({ id: "b", at: Date.now() + 9, note: { ...note, to: "Joe" } });
  removeNote("first");
  assert.deepEqual(loadNotes().map((s) => s.note.to), ["Joe"]);
});

test("typing on the note keeps every character and one gap between paragraphs", () => {
  const plain = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  for (const s of ["", "a", "a\n", "a\nb\n\nc", "a\n\n", "1 < 2 & <b>"]) assert.equal(plain(typedHtml(s)), s);
  assert.equal(tidy("\n\na\n\n\n\nb\u00a0c\r\n"), "a\n\nb c\n");
  assert.ok(typedHtml("a\n").endsWith("<br></span>") && !typedHtml("a").includes("<br>"));
});
