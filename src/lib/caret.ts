// The message as it's typed on the note. A blank line is as tall as the gap between printed paragraphs, so the caret sits on the printed words.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// the note prints any run of blank lines as one gap
export const tidy = (s: string) => s.replace(/\r/g, "").replace(/\u00a0/g, " ").replace(/^\n+/, "").replace(/\n{3,}/g, "\n\n");

export const typedHtml = (text: string) =>
  text.split(/(\n\n)/).filter(Boolean).map((x) => (x === "\n\n" ? `<i>${x}</i>` : `<span>${esc(x)}</span>`)).join("")
  + (/\n$|^$/.test(text) ? "<span><br></span>" : ""); // somewhere for the caret to stand on a new line
