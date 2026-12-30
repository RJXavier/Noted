// Saves the note on the page as a PNG: the note, this page's own CSS, its font and pictures go into an SVG, drawn to a canvas.

const NOTE_W = 540;
const PAD = 36; // room for the scalloped edge and the shadow
const SCALE = 2;

const toDataUrl = (blob: Blob) =>
  new Promise<string>((ok, fail) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result));
    r.onerror = () => fail(r.error);
    r.readAsDataURL(blob);
  });

const unquote = (s: string) => s.trim().replace(/^["']|["']$/g, "");

// An SVG image can't load files, so the fonts the note uses have to travel inside it.
async function pageCss(families: string[]) {
  const out: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    for (const rule of Array.from(sheet.cssRules)) {
      if (!(rule instanceof CSSFontFaceRule)) { out.push(rule.cssText); continue; }
      if (!families.includes(unquote(rule.style.getPropertyValue("font-family")))) continue;
      const file = /url\("?([^")]+)"?\)/.exec(rule.cssText);
      if (!file) continue;
      const res = await fetch(new URL(file[1], sheet.href ?? location.href));
      if (!res.ok) throw new Error(`font ${res.status}`);
      out.push(rule.cssText.replace(file[0], `url("${await toDataUrl(await res.blob())}")`));
    }
  }
  return out.join("\n");
}

// Same for the pictures and paper photos, wherever the markup or the CSS names one.
async function inlineImages(xhtml: string) {
  const files = /\/(?:pictures|textures|print)\/[\w-]+\.webp/g;
  const data = new Map<string, string>();
  await Promise.all([...new Set(xhtml.match(files))].map(async (path) => {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`picture ${res.status}`);
    data.set(path, await toDataUrl(await res.blob()));
  }));
  return xhtml.replace(files, (path) => data.get(path)!);
}

export async function notePng(note: HTMLElement): Promise<Blob> {
  const fontFamily = getComputedStyle(note.querySelector(".note-words")!).fontFamily;
  const headFamily = getComputedStyle(note.querySelector(".note-head")!).fontFamily;
  const css = await pageCss([fontFamily, headFamily].map((f) => unquote(f.split(",")[0])));

  const copy = note.cloneNode(true) as HTMLElement;
  copy.removeAttribute("data-grid");
  copy.style.setProperty("--note-font", fontFamily);
  copy.style.setProperty("--head-font", headFamily);
  copy.querySelectorAll(".pic").forEach((p) => p.classList.remove("is-selected", "is-landing"));

  const w = NOTE_W + PAD * 2;
  // a long message makes the note taller than 4:5
  const h = Math.ceil((NOTE_W * note.offsetHeight) / note.offsetWidth) + PAD * 2;

  const frame = document.createElement("div");
  frame.style.cssText = `width:${w}px;height:${h}px;padding:${PAD}px;background:#e7ebea`;
  const style = document.createElement("style");
  style.textContent = `${css}\n*, *::before, *::after { animation: none !important; }`;
  const box = document.createElement("div");
  box.className = "note-box";
  box.append(copy);
  frame.append(style, box);

  const xhtml = await inlineImages(new XMLSerializer().serializeToString(frame));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%">${xhtml}</foreignObject></svg>`;

  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();

  const canvas = document.createElement("canvas");
  canvas.width = w * SCALE;
  canvas.height = h * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((ok, fail) => canvas.toBlob((b) => (b ? ok(b) : fail(new Error("empty picture"))), "image/png"));
}
