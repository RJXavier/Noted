---
name: Noted
description: A two-ink print shop for making a note to someone you love and sending it as a link.
colors:
  sheet: "#ffffff"
  bright: "#ff3e96"
  dark: "#005cbe"
typography:
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontWeight: 400
  wordmark:
    fontFamily: "Bagel Fat One"
    fontWeight: 400
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontWeight: 700
---

# Design System: Noted

## Overview

A note is a small poster printed in two spot inks that darken where they cross. The maker is a room painted in the note's own bright ink: big tool names on the left, the note in the middle, and one white strip of choices on the right that ends in "Send it". Who it's for sits at the top as a sentence. The message is typed straight onto the note; below 1121px there is a box for it instead, because the words on the note are too small to type into.

The person who opens it gets "You've been Noted!" wall to wall in the same colour. They press a button and the note prints one ink at a time, or they rub the page until it shows.

## Colors

- Every note has one **bright** ink (ten ready-made) and one **dark** ink (ten ready-made). The page wears the same pair through `--bright` and `--dark`, so nothing in the interface may hard-code a brand colour.
- Small text uses `--deep`, the dark ink pulled towards black. Words on the bright ink are always `--deep`, never white.
- Writers can also mix their own bright, dark and paper colours. `between()` in `src/lib/note.ts` nudges those until words stay readable.
- Papers are light only. Ink multiplies, so it would disappear on a dark sheet.
- The message always prints in the dark ink, so every pair is readable.

## Typography

Anton is the voice of the interface: tool names, the main button, the greeting and the countdown. Bagel Fat One is the wordmark and the default headline on a note. Figtree does everything else. The message can use any of the note faces in `src/app/fonts.css` (files in `public/fonts`, so builds never fetch from Google). `HEADS` lists the headline faces; each has a `wide` value (its average letter width in ems) that `headSize()` uses to fit the headline to the sheet, so measure it when adding one.

The typing layer (`TypeOn.tsx`) is see-through text over the printed words. The two must wrap alike, so any change to `.note-words` spacing has to hold for `.typing` too.

## The print

- Layers mix with `mix-blend-mode: multiply`. Nothing between `.note` and an ink may create its own stacking context, or the inks stop mixing.
- Pictures are two dot plates each, `public/print/<id>-<a|b>-<big|fine|lines|lino>.webp`: `a` is the bright layer and `b` the dark one. They are white shapes used as masks, so any ink works. `scripts/plates.cjs` makes them from the full-colour pictures in `public/pictures`.
- Words over a picture lift the dark dots off around each letter (`.knock`, a fat outline in `lighten`).
- Pale bright inks (lightness above 0.36) get lettering with a dark-ink offset (`--edge`); they are too pale to carry words alone.
- The big shape is one bright-ink layer: an SVG mask or an edge-to-edge pattern, with its own fill, size, position and turn.
- Wobble shifts the bright layer only.

## Shape and depth

Square corners everywhere except round slider handles. The only shadow is under the sheet. The page is one flat colour, so the paper grain belongs to the note alone, and nothing on the page is tilted for effect. Controls live on the white strip as flat pale tints of the dark ink; the chosen one fills with `--deep`. Only the tool names, the sentence and the greeting sit on the colour.

## Motion

The opening is the one big moment: the bright layer rolls down, then the dark one. Elsewhere, only presses and a short stamp when a picture lands. All of it stops under reduced motion.

## Designs

Vary the arrangement as well as the picture: where the words sit, how many pictures there are, what runs off the edge. One picture on a coloured shape, right of centre, is already taken. Check new designs with a real message, not the placeholder.

## Don't

- No icons in the interface; words do the job.
- No decorative extras in the editor. If it isn't a control or the note, leave it out.
- First lines should sound like something a person would text, not a greeting card.
- No third ink, gradients or full-colour pictures on the note.
