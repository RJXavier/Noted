// Notes kept in this browser. Every write re-reads the list first, so two open tabs don't erase each other's notes.
import { DEFAULT_NOTE, Note, OCCASIONS, Pic, find } from "./note";
import { isSticker } from "./stickers";

export type Saved = { id: string; at: number; note: Note };

const KEY = "noted:notes";
const OLD_KEY = "little-notes:draft"; // the single draft from before notes were kept

// fills in options added since the note was saved
const tidy = (d: Partial<Note>): Note => d.bright
  ? { ...DEFAULT_NOTE, ...d, pics: (d.pics ?? []).filter((p: Pic) => isSticker(p.id)) }
  : { ...DEFAULT_NOTE, to: d.to ?? "", msg: d.msg ?? "", from: d.from ?? "", occ: find(OCCASIONS, d.occ ?? "").id };

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// newest first
export function loadNotes(): Saved[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return (JSON.parse(raw) as Saved[]).map((s) => ({ ...s, note: tidy(s.note) })).sort((a, b) => b.at - a.at);
    const old = localStorage.getItem(OLD_KEY);
    return old ? [{ id: "first", at: Date.now(), note: tidy(JSON.parse(old)) }] : [];
  } catch {
    return [];
  }
}

const write = (list: Saved[]) => {
  try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
};

export const saveNote = (s: Saved) => write([s, ...loadNotes().filter((x) => x.id !== s.id)]);
export const removeNote = (id: string) => write(loadNotes().filter((x) => x.id !== id));

// Answers a note in the same design, with the names swapped.
export const replyTo = (n: Note): Note =>
  ({ ...n, to: n.from, from: n.to, msg: "", head: "", sign: "", occ: "thanks", on: "" });
