# Code guide — Calculus Lab

This guide explains every part of the code: what it does, how to add a station, and how the numbers
on screen are produced. Everything is plain JavaScript with no external library, and it runs from one file.

## 1) Files

| File | Purpose |
|------|---------|
| `core.js` | Engine: station registry, language, routing, sliders, canvas stage, and the function-plot helper |
| `styles.css` | All styling, including the isolation rule for maths inside Arabic text |
| `template.html` | One HTML page with three placeholders: styles, engine, stations |
| `build.mjs` | Concatenates the above into `Calculus-Lab.html` |
| `station-NNN-*.js` | One station: its metadata plus an `init` function that draws and runs it |

## 2) Build (build.mjs)

```
node build.mjs   →   Calculus-Lab.html
```

It reads every `station-*.js` file in alphabetical order and replaces the three placeholders in the
template with `styles.css`, `core.js` and the stations. The reason is delivery: the lab must open by
double-click from a flash drive, with no server and no internet, so everything must live inside the
final file.

## 3) The engine (core.js)

### a) Station registry
```js
LAB.define({ ... });   // each station file calls this at load time
```
`LAB.stations` holds every station; on-screen order comes from `num`, not from load order.

### b) Language
- `LAB.lang` comes from `?lang=ar|en` in the URL, else `localStorage` (key `calc.lang`), else Arabic.
- `LAB.t(ar, en)` picks a string for the current language.
- `LAB.pick({ar, en})` picks from an object; every station string is written this way.
- The عربي/EN switch saves the choice on the device, so it becomes the default next time.

### c) Isolating maths inside Arabic text (essential for RTL)
```js
LAB.rich('نهاية sin x / x هي 1')
```
wraps every Latin/numeric/mathematical run inside Arabic text in `<span class="fx">`, and `.fx` in CSS
carries `direction:ltr; unicode-bidi:isolate`. Without it the bidi engine reorders formulas or moves a
minus sign to the wrong side. Spaces around the run stay **outside** the isolate, so Arabic words never
fuse into the maths.

### d) Axis numbers and metric tiles
- `LAB.n(s)` wraps a value in LRI/PDI (U+2066/U+2069) so it keeps its order inside Arabic text.
- Axis tick labels are always drawn with `dir:'ltr'`, so a tick reads "−1.00", never "1.00-".

### e) The stage
```js
var st = api.stage({ ratio: 0.52, onDraw: function(){ draw(); } });
```
- Scales the canvas by `devicePixelRatio` so it stays sharp on high-density screens.
- `ratio` sets the height as a share of the width; a `ResizeObserver` redraws on any resize.
- `onDraw` fires on resize. The first call is deferred until after `init`, because a station creates its
  metric tiles and controls after the stage.

### f) The plot helper (LAB.plot)
```js
var P = api.plot({ xlo:-3, xhi:3, ylo:-1, yhi:2 });
P.frame({ xlab:'x', ylab:'f(x)' });
P.curve(function(v){ return Math.sin(v); }, { color: api.C.teal });
```
It maps mathematical coordinates to pixels: `P.X(v)`, `P.Y(v)`, and back with `P.iX(px)`, `P.iY(py)`.
Methods: `frame` (grid, axes, tick numbers), `curve` (sampled function), `area` (region under a curve),
`rect` (Riemann rectangles), `line`, `arrow`, `dot`, `vline`/`hline`, `text` (pixel coords),
`label` (math coords), `box` (text background), `legend` (colour key). Curves clip out-of-range values so a
jump or asymptote never draws a false vertical line.

## 4) Station contract

```js
LAB.define({
  id: 'slug', num: 12, category: 'derivative',
  icon: LAB.ICON.curve,
  title: { ar: '...', en: '...' },
  subtitle: { ar: '...', en: '...' },
  card: { ar: 'one-line card', en: '...' },
  fact: { ar: 'the mathematics', en: '...' },
  tryThis: { ar: '<b>Try this:</b> ...', en: '...' },
  source: { label: '...', url: '...' },
  init: function (api) { /* everything else */ }
});
```

Inside `init`, `api` gives you:

| Member | Purpose |
|--------|---------|
| `api.stage(opts)` | the canvas stage |
| `api.plot(opts)` | the plot helper (needs a stage first) |
| `api.metric({label, unit})` | a number tile; returns `set(value, unit)` and `tone(color)` |
| `api.ui.slider(panel, {...})` | range slider |
| `api.ui.segmented(panel, {...})` | segmented choice buttons |
| `api.ui.toggle(panel, {...})` | on/off switch |
| `api.ui.button(panel, {...})` | action button |
| `api.setTakeaway(html)` | the takeaway line under the station |
| `api.anim(fn)` | continuous animation loop (only for moving simulations) |
| `api.onCleanup(fn)` | cleanup when leaving the station |
| `api.t / api.pick / api.fmt / api.n / api.sci` | the engine helpers |

## 5) Adding a station, step by step

1. Create `station-011-name.js` in the shape above with `num: 11`.
2. Put constants at the top of `init`, each with a comment naming where the number comes from.
3. Draw the idea, add one control the learner drives, and three metric tiles.
4. Make sure every displayed value is computed from the function inside `draw()`, never typed in.
5. Add the source to `SOURCES.md` and the station to its batch table in `README.md`.
6. Run `node build.mjs`, open the file, and check the station visually.

## 6) Quality rules

- No stored images and no hard-coded numbers: every curve and value is computed from the formula.
- Anything that is a model or an approximation says so on screen and in `SOURCES.md`.
- Arabic comments on every function and every block that does real work; English for technical names.
- A station that fails to initialise never takes down the app: the error shows in the stage area only.
