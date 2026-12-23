# Living mathematics

Creatures that glide, spin, pulse and give birth, out of one short equation. This is
[Lenia](https://chakazul.github.io/lenia.html), a smooth relative of Conway's Game of Life,
running on your graphics card, big and smooth on a phone. Seventeen published creatures are in
the box. Stir them, feed them, set down more, mutate their numbers, and share what you find.

**Try it: [living-math.tsortanidis.app](https://living-math.tsortanidis.app)**

<p>
  <img src="docs/phone.jpg" alt="The app on a phone: a glider gun, a round body in blue and coral, letting small ring-shaped gliders go into dark water. A paper label names it and says what it is doing." width="270">
  <img src="docs/card.jpg" alt="A story-size share picture: one creature in dark water, with a paper label giving its name, what it is doing and its numbers" width="270">
</p>

![Sixteen of the creatures, each in its own colour: rings, gears, ribbed swimmers, a spiral, a star](docs/gallery.jpg)

## What it does

- **A dish of creatures.** Each one is a published Lenia species: Orbium, the best known, a
  glider gun that lets small gliders go, a three-channel creature that divides until the dish
  holds a colony, gears that turn, swimmers with ribs.
- **A label that watches.** The label gives the creature's name and what it is doing: gliding,
  swimming in circles, spinning, pulsing, breaking in two. That line is measured from the cells
  a few times a second, not looked up.
- **A hand in the dish.** Drag to stir the water, touch to drop food, tap to set down another
  creature.
- **Mutate.** One button shifts the creature's numbers a little and puts it on trial. If it
  dissolves or overgrows, the app goes back. If it holds together you are looking at a creature
  nobody has named.
- **Share.** A 1080 x 1920 picture with the name and the numbers, and a link that opens the same
  creature with the same numbers.

## The rule

The dish is a grid of cells, each holding a number from 0 to 1. Every step, each cell adds up its
surroundings through a ring-shaped kernel `K`, and a growth function `G` turns that sum into
growth or decay:

```
A  <-  clip( A + dt * G(K * A), 0, 1 )
```

`G` is a narrow bump: the cell grows when the sum is close to a preferred value `mu`, within a
tolerance `sigma`, and shrinks otherwise. That is all of it. The extended rule used by two of the
creatures runs up to fifteen kernels at once over three channels of matter and adds their growths
up.

It comes from:

> Bert Wang-Chak Chan, "Lenia: Biology of Artificial Life", *Complex Systems* 28(3), 2019,
> 251-286. [arXiv:1812.05433](https://arxiv.org/abs/1812.05433)
>
> Bert Wang-Chak Chan, "Lenia and Expanded Universe", *Artificial Life Conference Proceedings*
> (ALIFE 2020), 221-229. [arXiv:2005.03742](https://arxiv.org/abs/2005.03742)

### What is real, and what is not

Real:

- The rule, the kernel and the growth functions are what Chan's published programs compute. Note
  that the species list's "kernel 1, growth 1" is the polynomial pair
  `(4r(1-r))^4` and `max(0, 1 - (u-mu)^2 / 9 sigma^2)^4`, as in `LeniaND.py`; the two
  multi-channel creatures use the Gaussian pair of the tutorial.
- Every creature's cells and numbers are copied from the published lists
  (`src/lenia/published.ts` says which), not invented here.
- The arithmetic is checked: see [Checks](#run-it-locally).
- What the label says is measured: bodies are counted on a coarse grid, and the one being
  followed is timed for speed, turning, spin and pulse (`src/lenia/watch.ts`).

Simplified:

- Cells are 16-bit floats on the GPU where the original uses 64-bit. The rule is chaotic, so two
  devices drift apart after a while.
- Creatures are resized for the screen: a kernel radius of 13 cells on a phone and 20 on a large
  display, where they were published at 10 to 28. Every creature is tested at both sizes, but a
  resized creature is a close copy, not the original.
- The dish wraps around.
- Stirring and feeding are not part of Lenia. They are a hand in the dish.
- A mutation shifts `mu` and `sigma` of every kernel by a few percent, sometimes more, and the
  mutant is on trial for 20 units of time. A mutant that passes is a true solution of the rule
  under new numbers, though some fall apart later. The app does not know whether it appears in
  the literature.
- A link carries the creature, its numbers and the layout of the dish, not the cells. A mutant is
  grown again by seeding the published creature and moving its numbers slowly to the mutant's.
  That usually works; when it does not, the app says so.
- Lenia has no colour. Brightness is the cell's value, the glow is the neighbourhood sum, a warm
  tint marks growth, and the wet look is lighting on the slope of the values.

## How it runs

- **WebGPU where it works, WebGL2 elsewhere.** A step is one compute dispatch on WebGPU, or one
  draw into a half-float texture on WebGL2. The shaders are written once, in a small subset of
  WGSL, and translated to GLSL for the second path (`src/gpu/shaders.ts`).
- **One quarter of the kernel.** The kernel is the same in every direction, so the shader walks
  one quadrant of it and reads the cells at the three quarter-turns of each offset.
- **The world fits the window.** A phone gets a dish of about 85 x 180 cells and a desktop about
  340 x 210, so the work per frame stays small enough for 60 frames per second. If frames run
  late anyway, the picture is drawn at a lower resolution; the creatures are left alone.
- **The picture.** The last two steps are blended so that motion is smooth between steps, read
  with a bicubic filter, and lit from their slope.

Measured on an Apple M1 Pro laptop by `npm run check:mobile`, in the browsers the checks use:

| Window | Browser | Path | Dish | Frames per second |
| --- | --- | --- | --- | --- |
| iPhone 14 | WebKit | WebGPU | 85 x 144, radius 13 | 55 to 60 |
| iPhone 14 | WebKit | WebGL2 | 85 x 144, radius 13 | 52 to 60 |
| 430 x 932 | WebKit | WebGPU | 130 x 282, radius 20 | 53 to 60 |
| 1440 x 900 | Chromium | WebGPU | 343 x 214, radius 20 | 60 |

The three-channel creatures, with fifteen kernels, ran at the same rates. The low end of each
range is the worst second of five on a machine that was busy with other work.

## Run it locally

You need Node 22.18 or newer.

```sh
npm install
npm run dev        # then open the address it prints
```

Checks:

```sh
npm test                                   # the rule on the CPU against the published update, the watcher, mutation, links
npx playwright install chromium webkit     # once
npm run test:gpu                           # both GPU paths against the CPU, and every creature alive on them
npm run build && npm run check:mobile      # every screen at phone sizes in WebKit: no overflow, 44 px targets, frame rates
```

Add `?gpu=webgl2` or `?gpu=webgpu` to the address to force a path.

## Where things are

```
src/lenia/       the rule, the creatures, the watcher, mutation (no browser needed)
src/gpu/         the two GPU paths: simulation and picture
src/dish.ts      the world: its size, its seeding, its clock
src/catalogue.ts the slide box: which creatures, in what colours
src/share.ts     the picture and the link
src/main.ts      the page
test/            unit tests, and the page that compares GPU with CPU
scripts/         the two browser checks
```

## Putting it on the web

`npm run build` writes a static site to `dist/`. Any static host will do. `wrangler.jsonc`
describes it as Cloudflare Workers static assets, and `public/_headers` sets the caching.

## Credits

Lenia, its rule and the creatures here are Bert Wang-Chak Chan's work. The cells and numbers
come from
[Chakazul/Lenia](https://github.com/Chakazul/Lenia) and the
[OpenLenia tutorial](https://github.com/OpenLenia/Lenia-Tutorial), both under the MIT licence.
The typefaces are Alegreya and Alegreya Sans. Licences are in `THIRD_PARTY_NOTICES`.

Made by [Christos Tsortanidis](https://tsortanidis.app). MIT licence.
