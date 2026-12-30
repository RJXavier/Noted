# Little Notes

Write a note for someone you love, print it in two inks, and send it as a link.

![The Little Notes editor: words on the left, the note in the middle, design choices on the right](docs/screenshot.webp)

The person you send it to sees a blank sheet with one button. When they press it, the note prints in front of them, one ink at a time.

## What you can do

- Start from 36 designs, or press "Surprise me"
- Add any of 95 pictures, then drag, turn, flip or recolour them
- Choose from 24 message fonts, 12 headline fonts, 20 inks and 14 papers, or mix your own colours
- Change the shapes, paper surfaces, edges, print styles, layout and opening
- Share a note as a link, save it as a picture, or print it on paper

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

There are no accounts and no database. The whole note is packed into the part of the link after `#`, which browsers don't send to the web server. The link isn't encrypted or password protected, so anyone who has it can read the note. Your unfinished draft stays in your own browser.

## How the code is laid out

| Path | What's there |
|---|---|
| `src/app/` | The two pages (the editor and `/n/`, where notes open) and all styles |
| `src/components/` | The editor, the note itself, and the opening |
| `src/lib/note.ts` | Every option, plus packing a note into a link |
| `src/lib/designs.ts` | The ready-made designs |
| `src/lib/stickers.ts` | The picture list |
| `public/print/` | The pictures as ink layers, made by `scripts/plates.cjs` |
| `DESIGN.md` | The design rules |

Built with Next.js, React and TypeScript.

**Never rename or remove an option or picture id.** Links people have already sent depend on them.

To add a picture, put a square transparent `.webp` in `public/pictures/`, run `node scripts/plates.cjs . 0 1`, and add it to `src/lib/stickers.ts`.

## Credits

- Pictures: [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji), MIT ([licence](public/pictures/LICENSE.txt)). The ink layers in `public/print/` are made from them.
- Paper textures: [ambientCG](https://ambientcg.com), CC0
- Fonts: [Google Fonts](https://fonts.google.com), under their own open licences ([list](public/fonts/README.txt))
