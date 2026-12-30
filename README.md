# Noted

Write a note for someone you love, print it in two inks, and send it as a link.

![The Noted editor: big tool names on the left, the note in the middle of a page in its own colour, and a white strip of choices on the right](docs/screenshot.webp)

The person you send it to sees "You've been Noted!" on a blank sheet. They press a button and the note prints in front of them, one ink at a time. Or you can have them rub the page until it shows.

## What you can do

- Start from 36 designs, or press "Surprise me"
- Add any of 95 pictures, then drag, turn, flip or recolour them
- Choose from 24 message fonts, 12 headline fonts, 20 inks and 14 papers, or mix your own colours
- Change the shapes, paper surfaces, edges, print styles, layout and opening
- Keep it shut until a date, with a countdown
- Share a note as a link or a QR code, save it as a picture, or print it flat or as a fold-up card
- Come back to your old notes, or answer one in the same design

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Runs the site while you work on it |
| `npm run build` | Builds the finished site into `out/` |
| `npm test` | Tests note links, designs and text fitting |
| `npm run lint` | Checks the code for common mistakes |

To try the finished build, run `npx serve out`. `npm start` doesn't work here, because the site has no server.

## Put it online

The build is a folder of plain files, so any static host works. On [Vercel](https://vercel.com), import the repository and keep the default settings. It needs no database, keys or environment variables.

The site expects to sit at the root of a domain. On GitHub Pages, use a custom domain or a `<name>.github.io` repository, not a project subfolder.

## Where notes are kept

There are no accounts and no database. The whole note is packed into the part of the link after `#`, which browsers don't send to the web server. The link isn't encrypted or password protected, so anyone who has it can read the note. The notes you write are kept in your own browser, so clearing its data deletes them. The opening date is a surprise, not a lock: the words are already in the link.

## How the code is laid out

| Path | What's there |
|---|---|
| `src/app/` | The two pages (the editor and `/n/`, where notes open) and all styles |
| `src/components/` | The editor, the note itself, and the opening |
| `src/lib/note.ts` | Every option, plus packing a note into a link |
| `src/lib/designs.ts` | The ready-made designs |
| `src/lib/stickers.ts` | The picture list |
| `src/lib/shelf.ts` | Notes kept in the browser, and replies |
| `src/lib/sound.ts` | The press sounds |
| `public/print/` | The pictures as ink layers, made by `scripts/plates.cjs` |
| `DESIGN.md` | The design rules |

Built with Next.js, React and TypeScript. QR codes come from [uqr](https://github.com/unjs/uqr).

**Never rename or remove an option or picture id.** Links people have already sent depend on them.

To add a picture, put a square transparent `.webp` in `public/pictures/`, run `node scripts/plates.cjs . 0 1`, and add it to `src/lib/stickers.ts`.

## Credits

- Pictures: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), MIT ([licence](public/pictures/LICENSE.txt)). The ink layers in `public/print/` are made from them.
- Paper textures: [ambientCG](https://ambientcg.com), CC0
- Fonts: [Google Fonts](https://fonts.google.com), under their own open licences ([list](public/fonts/README.txt))
