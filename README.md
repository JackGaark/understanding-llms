# Understanding LLMs

A one-page study site for the Week 1 Wednesday session, built with Svelte 5 and Vite. It has 16 chapters, the instructor's whiteboard diagrams redrawn, and short exercises about using a language model on contract payment terms.

## Open it

Double-click `dist/index.html`. It is a single self-contained file and needs no server or install.

## Work on it

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # local dev server
npm run check    # type and Svelte checks
npm run build    # writes dist/index.html
npm run preview  # serves the built site
```

## Where things are

| File | What it holds |
|---|---|
| `src/App.svelte` | Chapter list (titles, times, highlighted quotes) and chapter text |
| `src/lib/boards.js` | Diagrams for wide spaces, 1000 units across |
| `src/lib/boards-narrow.js` | The same diagrams for narrow spaces, 440 units across |
| `src/lib/Board.svelte` | Draws the diagrams and the moving light |
| `src/lib/Chapter.svelte` | Chapter layout |
| `src/lib/Choice.svelte`, `TokenBudget.svelte`, `Sampling.svelte` | Exercises |
| `src/lib/Network.svelte`, `Nav.svelte` | Opening network drawing and chapter bar |
| `src/app.css` | Page styles, including large-screen and phone sizes |
| `vite.config.js` | Puts scripts, styles and fonts inside `index.html` |

### Changing a diagram

Each diagram is plain data: `t` is text, `b` boxes, `o` discs, `a` arrows and `l` lines. Edit it in **both** `boards.js` and `boards-narrow.js`, then look at it at a wide and a phone width.

A diagram switches to the narrow version when its own space is 560px wide or less.

The moving light stays still for people who have reduced motion turned on.

## About the content

- **Quotes** come from an automatic transcript of the recording, lightly corrected, with cuts marked by "…". They have not been checked against the audio. Each has a timestamp.
- **Diagrams** are cleaned-up redrawings. Some gaps were filled from what was said, and unreadable symbols were left out.
- **Sampling, Evaluation and Case study** have no whiteboard diagram.
- **Contract examples, numbers and tools** are made up for teaching. No model, billing system or webhook is connected.

Before sharing this site publicly, check the quotes and diagrams against the recording, and ask the instructor or course provider for permission to publish their words and drawings.

## Fonts

Big Shoulders and Archivo are used under the SIL Open Font License. The license texts are in `public/licenses/`.
