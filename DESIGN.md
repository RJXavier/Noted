---
name: Little Notes
description: A two-ink print shop for making a note to someone you love and sending it as a link.
colors:
  desk: "#e7ebea"
  sheet: "#fbfcf8"
  bright: "#ff3e96"
  dark: "#005cbe"
typography:
  display:
    fontFamily: "Bagel Fat One"
    fontWeight: 400
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontWeight: 700
---

# Design System: Little Notes

## Overview

**North star: the two-ink press.** A note is a small poster printed in two spot inks that darken where they cross. The maker is the press bed: words on the left, the sheet in the middle with register marks, design controls on the right. The person who opens it gets a blank sheet with one button, and watches it print one ink at a time.

## Colors

- Every note has one **bright** ink (ten ready-made) and one **dark** ink (ten ready-made). The page wears the same pair through `--bright` and `--dark`, so nothing in the interface may hard-code a brand colour.
- Small text uses `--deep`, the dark ink pulled towards black. Words on the bright ink are always `--deep`, never white.
- Writers can also mix their own bright, dark and paper colours. `between()` in `src/lib/note.ts` nudges those until words stay readable.
- Papers are light only. Ink multiplies, so it would disappear on a dark sheet.
- The message always prints in the dark ink, so every pair is readable.

## Typography

Bagel Fat One is the default headline face, and the wordmark and the main button. Familjen Grotesk does everything else. The message can use any of the note faces in `src/app/fonts.css` (files in `public/fonts`, so builds never fetch from Google). `HEADS` lists the headline faces; each has a `wide` value (its average letter width in ems) that `headSize()` uses to fit the headline to the sheet, so measure it when adding one.

## The print

- Layers mix with `mix-blend-mode: multiply`. Nothing between `.note` and an ink may create its own stacking context, or the inks stop mixing.
- Pictures are two dot plates each, `public/print/<id>-<a|b>-<big|fine|lines|lino>.webp`: `a` is the bright layer and `b` the dark one. They are white shapes used as masks, so any ink works. `scripts/plates.cjs` makes them from the full-colour pictures in `public/pictures`.
- Words over a picture lift the dark dots off around each letter (`.knock`, a fat outline in `lighten`).
- Pale bright inks (lightness above 0.36) get lettering with a dark-ink offset (`--edge`); they are too pale to carry words alone.
- The big shape is one bright-ink layer: an SVG mask or an edge-to-edge pattern, with its own fill, size, position and turn.
- Wobble shifts the bright layer only.

## Shape and depth

Square corners everywhere except ink drums, round slider handles and the big disc. The only shadow is the sheet on the bed. Controls are flat paper with a 2px dark-ink outline; the chosen one fills with dark ink.

## Motion

The opening is the one big moment: the bright layer rolls down, then the dark one. Elsewhere, only presses and a short stamp when a picture lands. All of it stops under reduced motion.

## Don't

- No icons in the interface; words do the job.
- No third ink, gradients or full-colour pictures on the note.
