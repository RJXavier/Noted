"use client";

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  ALIGNS, BORDERS, BRIGHTS, DARKS, DEFAULT_NOTE, DOTS, EFFECTS, FILLS, FONTS, HEADS, HEAD_INKS, HEAD_SIZES, Hex, LAYOUTS, LEADS,
  MAX_HEAD, MAX_MSG, MAX_PICS, Note, OCCASIONS, OPENINGS, PAPERS, Pic, SHAPES, SIZES, TEXTURES,
  brightOf, darkOf, editKey, encodeNote, find, headline, paperOf,
} from "@/lib/note";
import { CATEGORIES, Category, STICKERS, getSticker, isSticker } from "@/lib/stickers";
import { DESIGNS, Look, MOODS, newInks, surprise } from "@/lib/designs";
import { NoteCard, Print, inkVars } from "./NoteCard";
import { KeepButtons } from "./KeepButtons";

const TABS = [
  { id: "looks", label: "Designs" },
  { id: "inks", label: "Inks" },
  { id: "pics", label: "Pictures" },
  { id: "shapes", label: "Shapes" },
  { id: "paper", label: "Paper" },
  { id: "layout", label: "Layout" },
  { id: "head", label: "Headline" },
  { id: "type", label: "Message" },
  { id: "open", label: "Opening" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const STARTERS: Record<string, string[]> = {
  love: ["I don't say it enough, but…", "The best part of my day is…", "I still remember the moment I knew…"],
  thanks: ["I never properly thanked you for…", "You probably don't know this, but you helped me…", "Because of you, I…"],
  birthday: ["Another year of you being wonderful.", "My wish for you this year is…", "Here's to the year ahead, and to…"],
  thinking: ["I've been thinking about you and wanted you to know…", "Whatever you're carrying right now…", "No need to reply. I just wanted to say…"],
  sorry: ["I've been thinking about what happened, and…", "You deserved better from me when…", "I'm sorry. I want to make it right by…"],
  congrats: ["I knew you could do it.", "All that work paid off:", "I'm so proud of you for…"],
  anniv: ["All these years, and I'd still pick you.", "My favourite memory of us is…", "Here's to every ordinary day since…"],
  missyou: ["It's too quiet here without you.", "I keep saving things up to tell you.", "The first thing we're doing when you're back is…"],
  getwell: ["Rest as long as you need.", "Everyone's asking after you.", "Doctor's orders from me:"],
  luck: ["You've done the hard part already.", "Whatever happens, I'm proud of you.", "Go and show them."],
  wedding: ["I've never seen you two look happier.", "My one piece of advice for you both:", "Thank you for letting me be there when…"],
  baby: ["We couldn't wait to meet you.", "You already have your parents wrapped around your finger.", "One day I'll tell you about…"],
  home: ["May the boiler behave and the neighbours be kind.", "First thing to do in the new place:", "I can already picture you there."],
  bye: ["It won't be the same without you.", "Promise you'll send news.", "Before you go, I wanted to say…"],
  holiday: ["Eat well, nap often, and leave the dishes.", "I hope this season is gentle with you.", "Save me a seat for…"],
  newyear: ["Here's to a kinder year.", "This year, I hope you…", "Best thing about last year? You."],
  just: ["No reason, really. I just wanted to say…", "Something reminded me of you today:", "Quick reminder that you are…"],
};

const DRAFT_KEY = "little-notes:draft";
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function Editor() {
  const [note, setNote] = useState<Note>(DEFAULT_NOTE);
  const [tab, setTab] = useState<Tab>("looks");
  const [sel, setSel] = useState<number | null>(null);
  const [snap, setSnap] = useState(false);
  const [cat, setCat] = useState<Category>("love");
  const [query, setQuery] = useState("");
  const [mood, setMood] = useState("all");
  const [justAdded, setJustAdded] = useState<number | null>(null);
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [starter, setStarter] = useState(0);
  const [asked, setAsked] = useState(false); // Print was pressed before the note was finished
  const noteRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  const current = useRef(note);
  const [past, setPast] = useState<Note[]>([]);
  const lastEdit = useRef({ key: "", at: 0 });
  const undoRef = useRef<HTMLButtonElement>(null);
  const pickedRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);

  // per-viewer draft, so a refresh doesn't lose words
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        // a draft from before two inks keeps its words and takes the new look
        current.current = d.bright
          ? { ...DEFAULT_NOTE, ...d, pics: (d.pics ?? []).filter((p: Pic) => isSticker(p.id)) }
          : { ...DEFAULT_NOTE, to: d.to ?? "", msg: d.msg ?? "", from: d.from ?? "", occ: find(OCCASIONS, d.occ).id };
        setNote(current.current);
      }
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(note)); } catch {}
    setLink("");
  }, [note]);

  // every change to the note goes through here so it can be undone
  const edit = useCallback((change: (n: Note) => Note) => {
    const prev = current.current;
    const next = change(prev);
    const key = editKey(prev, next);
    if (key === null) return;
    const now = Date.now();
    if (!key || key !== lastEdit.current.key || now - lastEdit.current.at > 800) setPast((p) => [...p.slice(-49), prev]);
    lastEdit.current = { key, at: now };
    current.current = next;
    setNote(next);
  }, []);
  const undo = useCallback(() => {
    const prev = past.at(-1);
    if (!prev) return;
    setPast(past.slice(0, -1));
    lastEdit.current = { key: "", at: 0 };
    current.current = prev;
    setNote(prev);
    setSel(null);
  }, [past]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== "z") return;
      // text boxes keep the browser's own undo
      if (e.target instanceof Element && e.target.closest("textarea, select, input:not([type=range], [type=checkbox])")) return;
      e.preventDefault();
      undo();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo]);

  const set = useCallback(<K extends keyof Note>(k: K, v: Note[K]) => edit((n) => ({ ...n, [k]: v })), [edit]);
  const setPic = useCallback((i: number, patch: Partial<Pic>) =>
    edit((n) => ({ ...n, pics: n.pics.map((p, j) => (j === i ? { ...p, ...patch } : p)) })), [edit]);
  const wear = (look: Look) => { edit((n) => ({ ...n, ...look })); setSel(null); };

  const snapXY = useCallback((x: number, y: number) =>
    snap ? [Math.round(x / 5) * 5, Math.round(y / 4) * 4] : [x, y], [snap]);

  // ---- pictures ----
  const addPic = (id: string, at?: { x: number; y: number }) => {
    if (note.pics.length >= MAX_PICS) return;
    const k = note.pics.length;
    const spot = at ?? { x: [72, 28, 78, 24, 50, 66, 34][k % 7], y: [22, 70, 64, 30, 84, 44, 50][k % 7] };
    const [x, y] = snapXY(spot.x, spot.y);
    edit((n) => ({ ...n, pics: [...n.pics, { id, x, y, r: [-8, 6, -4, 10, 0][k % 5], s: 34, fx: "both" }] }));
    setSel(k);
    setJustAdded(k);
    window.setTimeout(() => setJustAdded(null), 450);
  };

  const removePic = (i: number) => {
    edit((n) => ({ ...n, pics: n.pics.filter((_, j) => j !== i) }));
    setSel(null);
    window.setTimeout(() => undoRef.current?.focus()); // the picture and its controls are gone
  };
  const duplicatePic = (i: number) => {
    if (note.pics.length >= MAX_PICS) return;
    const p = note.pics[i];
    edit((n) => ({ ...n, pics: [...n.pics, { ...p, x: clamp(p.x + 6, 0, 100), y: clamp(p.y + 5, 0, 100) }] }));
    setSel(note.pics.length);
  };
  const pickPic = (i: number) => {
    setSel(i);
    setTab("pics");
    window.setTimeout(() => pickedRef.current?.focus());
  };
  const putDown = () => {
    const el = noteRef.current?.querySelectorAll<HTMLElement>(".pic")[sel ?? -1];
    setSel(null);
    el?.focus();
  };
  const layer = (i: number, dir: 1 | -1) => {
    const j = i + dir;
    if (j < 0 || j >= note.pics.length) return;
    edit((n) => {
      const pics = [...n.pics];
      [pics[i], pics[j]] = [pics[j], pics[i]];
      return { ...n, pics };
    });
    setSel(j);
  };

  const onPicPointerDown = (i: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setSel(i);
    setTab("pics");
    const box = noteRef.current?.getBoundingClientRect();
    if (!box) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const start = note.pics[i];
    const sx = e.clientX, sy = e.clientY;
    const move = (ev: PointerEvent) => {
      const nx = clamp(start.x + ((ev.clientX - sx) / box.width) * 100, 0, 100);
      const ny = clamp(start.y + ((ev.clientY - sy) / box.height) * 100, 0, 100);
      const [x, y] = snapXY(nx, ny);
      setPic(i, { x, y });
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  // keyboard nudging for the selected picture
  useEffect(() => {
    if (sel === null) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (t instanceof Element && t.closest("input, textarea, select")) return;
      const p = note.pics[sel];
      if (!p) return;
      const step = e.shiftKey ? 5 : 1;
      const map: Record<string, () => void> = {
        ArrowLeft: () => setPic(sel, { x: clamp(p.x - step, 0, 100) }),
        ArrowRight: () => setPic(sel, { x: clamp(p.x + step, 0, 100) }),
        ArrowUp: () => setPic(sel, { y: clamp(p.y - step, 0, 100) }),
        ArrowDown: () => setPic(sel, { y: clamp(p.y + step, 0, 100) }),
        Delete: () => removePic(sel),
        Backspace: () => removePic(sel),
        Escape: putDown,
        "[": () => setPic(sel, { r: p.r - (e.shiftKey ? 1 : 15) }),
        "]": () => setPic(sel, { r: p.r + (e.shiftKey ? 1 : 15) }),
      };
      const fn = map[e.key];
      if (fn) { e.preventDefault(); fn(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onDrop = (e: React.DragEvent) => {
    const id = e.dataTransfer.getData("text/sticker");
    const box = noteRef.current?.getBoundingClientRect();
    if (!id || !box) return;
    e.preventDefault();
    addPic(id, {
      x: clamp(((e.clientX - box.left) / box.width) * 100, 0, 100),
      y: clamp(((e.clientY - box.top) / box.height) * 100, 0, 100),
    });
  };

  // ---- send ----
  const ready = note.to.trim() && note.msg.trim() && note.from.trim();
  const missing = [!note.to.trim() && "who it's for", !note.msg.trim() && "a message", !note.from.trim() && "your name"].filter(Boolean);
  const seal = () => {
    if (!ready) {
      setAsked(true);
      const first = !note.to.trim() ? "to" : !note.msg.trim() ? "msg" : "from";
      wordsRef.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus();
      return;
    }
    const url = new URL("n/", window.location.href);
    url.hash = encodeNote(note);
    setAsked(false);
    setSel(null);
   
    setLink(url.href);
    setCopied(false);
    window.setTimeout(() => readyRef.current?.focus());
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setCopied(true); } catch { setCopied(false); }
  };
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  const selPic = sel !== null ? note.pics[sel] : null;
  const stickers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STICKERS.filter((s) => (q ? s.label.toLowerCase().includes(q) : s.cat === cat));
  }, [cat, query]);

  const starterLine = () => {
    const list = STARTERS[note.occ];
    const line = list[starter % list.length];
    setStarter((s) => s + 1);
    set("msg", (note.msg ? note.msg.replace(/\s*$/, "") + "\n\n" + line : line).slice(0, MAX_MSG));
  };

  const auto = headline({ ...note, head: "" });
  const bright = brightOf(note), dark = darkOf(note);
  const calm = useDeferredValue(note); // the design previews catch up after typing

  // a row of choices; the pressed one is filled with ink
  const options = <K extends "tex" | "border" | "size" | "align" | "open" | "shape" | "fill" | "dots" | "hsize" | "hink" | "layout" | "lead">(k: K, list: readonly { id: Note[K]; label: string }[]) => (
    <div className="chips">
      {list.map((x) => (
        <button key={x.id} type="button" className="chip" aria-pressed={note[k] === x.id} onClick={() => set(k, x.id)}>{x.label}</button>
      ))}
    </div>
  );

  const slider = (k: "slip" | "shx" | "shy" | "shs" | "shr", label: string, min: number, max: number, step = 1) => (
    <label className="block"><span>{label}</span>
      <input type="range" min={min} max={max} step={step} value={note[k]} onChange={(e) => set(k, +e.target.value)} />
    </label>
  );
  const mixOwn = (k: "bright" | "dark" | "paper", color: string) => (
    <>
      <i style={{ backgroundColor: color }} />Your own
      <input type="color" className="sr" value={color.toLowerCase()} aria-label={`Mix your own ${k === "paper" ? "paper" : `${k} ink`}`} onChange={(e) => set(k, e.target.value as Hex)} />
    </>
  );
  const faces = (k: "font" | "hfont", list: readonly { id: string; label: string; cssVar: string; scale?: number }[]) => (
    <div className="fonts">
      {list.map((f) => (
        <button key={f.id} type="button" className="chip" aria-pressed={note[k] === f.id} onClick={() => edit((n) => ({ ...n, [k]: f.id }))}
          style={{ fontFamily: `var(${f.cssVar})`, fontSize: `${1.1 * (f.scale ?? 1.1)}rem`, fontWeight: k === "hfont" ? 400 : undefined }}>{f.label}</button>
      ))}
    </div>
  );

  return (
    <main className="shop" style={inkVars(note)}>
      <section className="col words" aria-label="Write your note" ref={wordsRef}>
        <h1 className="logo">Little <span>Notes</span></h1>
        <div className="row">
          <label className="field"><span>To</span>
            <input name="to" value={note.to} maxLength={60} placeholder="Nan" autoComplete="off" onChange={(e) => set("to", e.target.value)} />
          </label>
          <label className="field"><span>From</span>
            <input name="from" value={note.from} maxLength={60} placeholder="Your name" autoComplete="off" onChange={(e) => set("from", e.target.value)} />
          </label>
        </div>
        <label className="field"><span>What&apos;s it for?</span>
          <select value={note.occ} onChange={(e) => set("occ", e.target.value as Note["occ"])}>
            {OCCASIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </label>
        <label className="field"><span>Headline</span>
          <input name="head" value={note.head} maxLength={MAX_HEAD} placeholder={`${auto.dark} ${auto.bright}`} autoComplete="off" onChange={(e) => set("head", e.target.value)} />
        </label>
        <div className="field">
          <label htmlFor="msg">Message</label>
          <textarea id="msg" name="msg" value={note.msg} maxLength={MAX_MSG} placeholder="Say it how you'd say it." onChange={(e) => set("msg", e.target.value)} />
          <p className="under"><button type="button" className="link" onClick={starterLine}>Give me a first line</button><span>{note.msg.length}/{MAX_MSG}</span></p>
        </div>
        <label className="field"><span>Sign-off</span>
          <input name="sign" value={note.sign} maxLength={MAX_HEAD} placeholder="All my love," autoComplete="off" onChange={(e) => set("sign", e.target.value)} />
        </label>
        <div className="plates" aria-hidden="true">
          <figure><div inert><NoteCard note={note} layer="a" /></div><figcaption>{bright.label} layer</figcaption></figure>
          <figure><div inert><NoteCard note={note} layer="b" /></div><figcaption>{dark.label} layer</figcaption></figure>
        </div>
      </section>

      <section className="bed" aria-label="Your note"
        onDragOver={(e) => { if (e.dataTransfer.types.includes("text/sticker")) e.preventDefault(); }}
        onDrop={onDrop}>
        <div className="sheet">
          <NoteCard
            ref={noteRef}
            note={note}
            editable
            selected={sel}
            showGrid={snap && sel !== null}
            onPicPointerDown={onPicPointerDown}
            onPicPick={pickPic}
            landing={justAdded}
            onBackgroundPointerDown={() => setSel(null)}
          />
        </div>
      </section>

      <section className="col press" aria-label="Design and print">
        {link ? (
          <div className="ready" ref={readyRef} tabIndex={-1} role="group" aria-label="Your note is ready">
            <h2>Hot off the press</h2>
            <p>Send this link to {note.to}. Anyone who has it can read the note, and it can&apos;t be changed once sent.</p>
            <input readOnly value={link} onFocus={(e) => e.target.select()} aria-label="Your note's link" />
            <button type="button" className="go" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
            <div className="row">
              <a className="btn" href={link} target="_blank" rel="noopener">See it open</a>
              {canShare && <button type="button" className="btn" onClick={() => navigator.share({ title: `A note for ${note.to}`, url: link }).catch(() => {})}>Share</button>}
            </div>
            <button type="button" className="link" onClick={() => setLink("")}>Keep designing</button>
          </div>
        ) : (
          <>
            <div className="tabs" role="tablist" aria-label="Design">
              {TABS.map((t) => (
                <button key={t.id} id={`tab-${t.id}`} role="tab" type="button" aria-selected={tab === t.id} aria-controls="panel" onClick={() => { setTab(t.id); if (t.id !== "pics") setSel(null); }}>{t.label}</button>
              ))}
            </div>

            <div className="panel" id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
              {tab === "looks" && (
                <>
                  <div className="grid2">
                    <button type="button" className="btn" onClick={() => wear(surprise())}>Surprise me</button>
                    <button type="button" className="btn" onClick={() => edit((n) => ({ ...n, ...newInks() }))}>New colours</button>
                  </div>
                  <div className="chips" role="group" aria-label="Moods">
                    {[{ id: "all", label: "All" }, ...MOODS].map((m) => (
                      <button key={m.id} type="button" className="chip" aria-pressed={mood === m.id} onClick={() => setMood(m.id)}>{m.label}</button>
                    ))}
                  </div>
                  <div className="looks">
                    {DESIGNS.filter((d) => mood === "all" || d.mood === mood).map((d) => (
                      <div key={d.id} className="look">
                        <div inert><NoteCard note={{ ...calm, ...d.look, msg: calm.msg || "Your words go here." }} /></div>
                        <button type="button" onClick={() => wear(d.look)}>{d.label}</button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {tab === "inks" && (
                <>
                  <div className="row">
                    {([["bright", "Bright ink", BRIGHTS], ["dark", "Dark ink", DARKS]] as const).map(([k, label, list]) => (
                      <fieldset key={k}>
                        <legend>{label}</legend>
                        {list.map((x) => (
                          <button key={x.id} type="button" className="drum" aria-pressed={note[k] === x.id} onClick={() => edit((n) => ({ ...n, [k]: x.id }))}>
                            <i style={{ backgroundColor: x.color }} />{x.label}
                          </button>
                        ))}
                        <label className="drum" data-on={note[k][0] === "#" || undefined}>{mixOwn(k, k === "bright" ? bright.color : dark.color)}</label>
                      </fieldset>
                    ))}
                  </div>
                  <div className="mix" aria-hidden="true"><i /><i /></div>
                  <label className="block"><span>Wobble</span><small>How far the two layers slip apart</small>
                    <input type="range" min={0} max={10} value={note.slip} onChange={(e) => set("slip", +e.target.value)} />
                  </label>
                  <fieldset><legend>Picture print</legend>{options("dots", DOTS)}</fieldset>
                </>
              )}

              {tab === "shapes" && (
                <>
                  <fieldset>
                    <legend>Big shape</legend>
                    <div className="shapes">
                      {SHAPES.map((s) => (
                        <button key={s.id} type="button" aria-pressed={note.shape === s.id} onClick={() => edit((n) => ({ ...n, shape: s.id, shx: 0, shy: 0, shs: 100, shr: 0 }))}>
                          <span className="shape-art"><span className="note-shape" data-shape={s.id} data-fill={note.fill}><i /></span></span>{s.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  {note.shape !== "none" && (
                    <>
                      {!["stripes", "checks", "zigzag", "polka"].includes(note.shape) && <fieldset><legend>Fill</legend>{options("fill", FILLS)}</fieldset>}
                      {slider("shs", "Size", 20, 200, 5)}
                      {slider("shx", "Left and right", -60, 60)}
                      {slider("shy", "Up and down", -60, 60)}
                      {slider("shr", "Turn", -180, 180, 5)}
                    </>
                  )}
                </>
              )}

              {tab === "pics" && (selPic ? (
                <div className="picked" ref={pickedRef} tabIndex={-1} role="group" aria-label={`${getSticker(selPic.id)?.label} picture`}>
                  <div className="picked-head"><h2>{getSticker(selPic.id)?.label}</h2><button type="button" className="btn" onClick={putDown}>Done</button></div>
                  <fieldset><legend>Print it in</legend>
                    <div className="chips">
                      {EFFECTS.map((fx) => (
                        <button key={fx.id} type="button" className="chip" aria-pressed={selPic.fx === fx.id} onClick={() => setPic(sel!, { fx: fx.id })}>{fx.label}</button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block"><span>Size</span>
                    <input type="range" min={8} max={90} value={selPic.s} onChange={(e) => setPic(sel!, { s: +e.target.value })} />
                  </label>
                  <label className="block"><span>Turn</span>
                    <input type="range" min={-180} max={180} step={5} value={selPic.r} onChange={(e) => setPic(sel!, { r: +e.target.value })} />
                  </label>
                  <div className="grid2">
                    <button type="button" className="btn" onClick={() => layer(sel!, -1)} disabled={sel === 0}>Send back</button>
                    <button type="button" className="btn" onClick={() => layer(sel!, 1)} disabled={sel === note.pics.length - 1}>Bring forward</button>
                    <button type="button" className="btn" onClick={() => duplicatePic(sel!)} disabled={note.pics.length >= MAX_PICS}>Duplicate</button>
                    <button type="button" className="btn" onClick={() => setPic(sel!, { flip: !selPic.flip })}>Flip</button>
                    <button type="button" className="btn" onClick={() => setPic(sel!, { x: 50 })}>Centre</button>
                    <button type="button" className="btn" onClick={() => removePic(sel!)}>Remove</button>
                  </div>
                  <p>Drag it on the note. Arrow keys nudge it, [ and ] turn it.</p>
                </div>
              ) : (
                <>
                  <input type="search" className="find" value={query} placeholder={`Find one of ${STICKERS.length} pictures`} aria-label="Find a picture" onChange={(e) => setQuery(e.target.value)} />
                  <div className="chips" role="group" aria-label="Picture sets">
                    {CATEGORIES.map((c) => (
                      <button key={c.id} type="button" className="chip" aria-pressed={!query.trim() && cat === c.id} onClick={() => { setCat(c.id); setQuery(""); }}>{c.label}</button>
                    ))}
                  </div>
                  <div className="pics">
                    {stickers.map((s) => (
                      <button key={s.id} type="button" title={`Add ${s.label}`} aria-label={`Add ${s.label}`}
                        draggable onDragStart={(e) => e.dataTransfer.setData("text/sticker", s.id)}
                        onClick={() => addPic(s.id)} disabled={note.pics.length >= MAX_PICS}>
                        <Print id={s.id} dots={note.dots} />
                      </button>
                    ))}
                  </div>
                  <p>
                    {!stickers.length ? `No picture called "${query.trim()}".` : note.pics.length >= MAX_PICS
                      ? `That's the limit of ${MAX_PICS} pictures.`
                      : `Press a picture to add it, or drag it across. ${note.pics.length} of ${MAX_PICS} used.`}
                  </p>
                  <label className="check"><input type="checkbox" checked={snap} onChange={(e) => setSnap(e.target.checked)} /> Snap to a grid</label>
                </>
              ))}

              {tab === "paper" && (
                <>
                  <fieldset>
                    <legend>Colour</legend>
                    <div className="papers">
                      {PAPERS.map((p) => (
                        <button key={p.id} type="button" aria-pressed={note.paper === p.id} onClick={() => set("paper", p.id)}><i style={{ backgroundColor: p.bg }} />{p.label}</button>
                      ))}
                      <label data-on={note.paper[0] === "#" || undefined}>{mixOwn("paper", paperOf(note).bg)}</label>
                    </div>
                  </fieldset>
                  <fieldset><legend>Surface</legend>{options("tex", TEXTURES)}</fieldset>
                </>
              )}

              {tab === "layout" && (
                <>
                  <fieldset><legend>Where the words go</legend>{options("layout", LAYOUTS)}</fieldset>
                  <fieldset><legend>Line up</legend>{options("align", ALIGNS)}</fieldset>
                  <fieldset><legend>Edge</legend>{options("border", BORDERS)}</fieldset>
                </>
              )}

              {tab === "head" && (
                <>
                  <fieldset><legend>Headline lettering</legend>{faces("hfont", HEADS)}</fieldset>
                  <fieldset><legend>Size</legend>{options("hsize", HEAD_SIZES)}</fieldset>
                  <fieldset><legend>Ink</legend>{options("hink", HEAD_INKS)}</fieldset>
                </>
              )}

              {tab === "type" && (
                <>
                  <fieldset><legend>Message lettering</legend>{faces("font", FONTS)}</fieldset>
                  <fieldset><legend>Size</legend>{options("size", SIZES)}</fieldset>
                  <fieldset><legend>Line spacing</legend>{options("lead", LEADS)}</fieldset>
                </>
              )}

              {tab === "open" && (
                <>
                  <p>They get a blank sheet with one big button. Press it and your note prints in front of them, one ink at a time.</p>
                  <fieldset><legend>What comes with it</legend>{options("open", OPENINGS)}</fieldset>
                </>
              )}
            </div>
          </>
        )}

        <div className="out">
          {!link && (
            <>
              <p className="needs" role="status">{asked && !ready ? `Still needs ${missing.join(", ").replace(/, ([^,]*)$/, " and $1")}.` : ""}</p>
              <button type="button" className="go" onClick={seal}>Print it</button>
            </>
          )}
          <div className="keep">
            <button ref={undoRef} type="button" className="btn" onClick={undo} disabled={!past.length} title="Undo (Ctrl+Z)">Undo</button>
            <KeepButtons noteRef={noteRef} />
          </div>
        </div>
      </section>
    </main>
  );
}
