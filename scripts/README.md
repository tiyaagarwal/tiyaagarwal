# README artwork

Every image in `../assets` is generated. The profile is laid out as a notebook
in an "aurora night" style: deep plum sheets lit by soft lilac, rose and peach
glows, a gradient name, a serif for display and mono for labels, with projects
drawn as plates. It is deliberately a different design from the portfolio site.

GitHub serves README images under a strict content policy (no web fonts, no
scripts), so each sheet is an SVG with text drawn as outlines and motion done in
CSS/SMIL inside the file. All motion stops under `prefers-reduced-motion`.

| File | What it does |
| --- | --- |
| `build-assets.cjs` | Builds every panel and button, and `glyphs.json`. |
| `panels/*.cjs` | One module per sheet. Copy lives here: edit text, then rebuild. |
| `lib/type.cjs` | Shapes text with fontkit (kerning included) and emits glyph outlines once per file. |
| `lib/kit.cjs` | Design tokens (colour, type, motion) and drawing primitives: sheet, stamp, boxes, arrows, chips. |
| `activity.cjs` | Renders `assets/activity.svg` from the GitHub API. No dependencies; runs daily in Actions. |
| `glyphs.json` | Glyph outlines used by `activity.cjs` (from Fraunces, Geist and JetBrains Mono, SIL OFL 1.1). |

## Rebuilding the panels

Needs Node 18+, [fontkit](https://github.com/foliojs/fontkit) and these fonts in
`scripts/.fonts/` (git-ignored):

- [Fraunces](https://github.com/undercasetype/Fraunces) 600 as `Fraunces-600.woff2`
- [Geist](https://github.com/vercel/geist-font) static TTFs 400, 500 and 600, plus a
  full-coverage `Geist-Full-400.ttf` for arrows
- [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) 400

fontkit decodes the `+` of the Fraunces woff2 wrongly, so `kit.cjs` draws that one
character from Geist.

```sh
npm i --no-save fontkit
node scripts/build-assets.cjs          # everything
node scripts/build-assets.cjs projects # only files whose name contains "projects"
```

## Refreshing the activity card by hand

```sh
GITHUB_TOKEN=$(gh auth token) node scripts/activity.cjs
```
