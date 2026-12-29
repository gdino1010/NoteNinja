# NoteNinja

A browser-based sheet music practice app. Identify natural notes on a treble or bass staff, build accuracy in practice mode, and track your speed with timed tests.

## Features

- Practice treble clef, bass clef, or both.
- Choose notes on the staff or extend the range to one or two ledger lines.
- Track correct answers, total answers, accuracy, and your current streak.
- Take timed tests of 25, 50, or 100 notes.
- Save your five fastest completed tests and your fastest perfectly accurate test for each combination of clef, range, and note count.
- Switch between light and dark themes.
- Hear short sound effects for correct and incorrect answers and for starting and completing a timed test. Use **Sound on / Sound off** in the header to mute or enable them.
- Review an expandable note-reading reference with line and space mnemonics.

Notes are drawn with SVG. The app uses plain JavaScript and CSS, with Vite for development and production builds. No account or backend is required.

## Getting started

Install Node.js 20.19+ (20.x) or 22.12+ and npm, then run:

```sh
npm ci
npm run dev
```

Open the local URL printed in your terminal. Vite updates the page as you edit the source files.

You can also open `index.html` using IntelliJ's browser button without starting Vite. Styles, scripts, and images use relative paths so IntelliJ's built-in web server can serve the app directly.

## How to use

### Practice

1. Select a clef and note range.
2. Type the displayed note's letter, **A–G**, and press **Enter** or click **Check note**. No octave number is required.
3. Each submitted answer immediately shows the next note and clears the input. Feedback about the previous answer stays visible until your next submission. Typing alone never changes the displayed note.

**Skip note** reveals the answer, counts as an incorrect attempt, and immediately advances to the next note. **Reset score** clears the current practice statistics.

### Timed test

1. Select **Timed test**, choose your clef, range, and note count, then click **Start test**.
2. Answer with **A–G** and **Enter**. Each answer advances automatically, and the timer starts as soon as the test begins.
3. Complete all notes to see your time, accuracy, and personal bests. Incorrect and skipped notes count against accuracy and each add a five-second penalty to the displayed and saved time. The results show the total penalty. Existing saved times are updated to include penalties based on their incorrect and skipped answers.

Settings are locked during a test. **Cancel test** ends the attempt without saving a record.

## Saved data

Personal bests, your theme preference, and your sound preference are stored in your browser's `localStorage`. Practice statistics reset when the page reloads. Records are specific to the browser and site address; they do not sync across devices. Clearing site data removes them.

If browser storage is unavailable, records are kept only until the page closes. The app does not require network requests after its files have loaded, but it does not install an offline cache for future visits.

## Commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the dependencies recorded in the lockfile. |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Serve the production build locally after building. |

Deploy the generated `dist/` directory to a static hosting service. The preview command is intended for checking a build locally.

## Project structure

```text
index.html         Page structure and controls
src/main.js        Note generation, SVG drawing, scoring, timer, and storage
src/sounds.js      Browser-generated interface sound effects
src/style.css      Layout, responsive styles, and theme colors
src/assets/        NoteNinja logo and browser tab icon
vite.config.js     Vite development configuration
package.json       Dependencies and npm commands
package-lock.json  Locked dependency versions
```
