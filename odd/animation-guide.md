# Animation guide for lesson diagrams

Binding for anyone who writes or changes a diagram. If something here and your own idea disagree, this file wins. Reference to copy: `StateChangesVisual` in `apps/mobile/src/components/visuals/ParadigmBasicsVisuals.tsx`.

## 1. What a good diagram does

It shows ONE idea happening, not a decoration. With the sound off and the caption covered, a beginner must be able to say what happened. So:

1. **Cause, then trip, then effect.** The thing that acts lights up; something travels from it to its target; only when it arrives does the target change. Never change a value before the token arrives. Never change two things at once unless the caption says so.
2. **One action per beat.** What the caption says is what moves, during that same beat.
3. **The final frame explains itself**: all boxes and final values visible, no token left halfway, nothing half faded.
4. **It is true.** Values, order and results are the ones the real program would give.

## 2. Time

A story is 3-5 beats. Texts, durations and sounds are already in `src/visuals/specs.ts`. Never type an absolute millisecond. Always:

```tsx
const at = (beat: number, offset: number) => timeline.beats[beat]!.start + offset;
```

Beats count from 0. Inside a beat of about 1700 ms use this rhythm:

| ms from the start of the beat | What happens |
| --- | --- |
| 0 - 250 | what acts lights up (`ActiveLine` or `HaloRect`) |
| 250 - 450 | the token appears on it and rests |
| 450 - 1100 | the token travels (600-900 ms; never under 500) |
| 1100 - 1400 | the target changes (`ChangingValue`, `LayoutText`) |
| 1400 - end | rest: nothing moves, the learner reads |

- Every beat ends with at least 250 ms of rest.
- Beat 0 only builds the scene: boxes from `at(0,0)`, one every 150-200 ms, their texts 300 ms after their box, everything ready at 1200 ms.
- The last beat adds the note and a `HaloRect ... keep` around the result, and moves nothing else.

## 3. Pieces to use

| Need | Piece | File |
| --- | --- | --- |
| Box that draws its border | `RevealRect` | VisualParts |
| Text of the layout | `LayoutText` (by id) | MotionParts |
| Something that travels | `MovingToken` | MotionParts |
| A line or arrow that draws itself | `FlowLine` | MotionParts |
| A value that changes in one place | `ChangingValue` | MotionParts |
| A program line that is running | `ActiveLine` | MotionParts |
| Outline that marks a box | `HaloRect` | VisualParts |

Do not write a new animated component if one of these does it. Do not use `G` with an animated `transform`: it does not move on the web. Do not use `setTimeout`, `withTiming`, `useEffect` or React state for motion: everything depends only on `time`, or pause, replay and the frame sheet stop working.

## 4. Positions

- Boxes and texts are in `src/visuals/layout.ts`, already checked for overlaps and edges. Read them with `layoutBox` and `layoutText`. **Never type the x, y or font size of a box or a text**, and do not change the layout: if something seems wrong, report it.
- Positions of tokens and lines are computed from boxes: `box.x + box.w` is its right edge, `box.y + box.h / 2` its vertical centre.
- Lines start and end 4 units away from the box border and never cross a box or a text.
- A token never rests on top of a text. While travelling it may pass over the border of its origin or target, not over other texts. When it goes into a box that has a value, it fades out on arrival and the value changes at that same moment.
- Draw order, first to last: boxes, highlights, lines, texts, values, tokens, final halos.

## 5. Colour

| Meaning | Colour |
| --- | --- |
| Box at rest | `colors.border` |
| Main actor, titles | `colors.primaryBright` |
| What travels | `colors.accent` |
| Something that is changing or being checked | `colors.warning` |
| Result, "yes", done | `colors.success` |
| Left out, "no" | `colors.danger` |
| Notes | `colors.textMuted` |

At most 4 colours in one diagram, and a colour means the same thing during the whole story.

## 6. Mistakes already made here (do not repeat them)

- Four curves each with its own scale: "constant" looked like the one that grows most.
- "problem 8 -> solution 8": it moved nicely and solved nothing.
- A marker drawn on top of the position number.
- A "disordered list" that was in order.
- The value changing before the arrow arrived.
- A border with a made-up dash length, left half drawn.
- A token travelling to the centre of a box and covering its name: enter and leave by the edges.
- A circle or token visible before its moment: with progress 0 its opacity must be 0.
- All tests green and nobody had looked at the drawing.

## 7. How to check

1. `npx vitest run test/visualLayout.test.ts test/timeline.test.ts` and `npx tsc -p tsconfig.json --noEmit` in `apps/mobile`.
2. Read your component as a table: for each beat write what lights up, what travels from where to where, what changes and at which ms. Compare it line by line with the script of the task. Include that table in your report.
3. The parent looks at the frame sheet `/dibujos/<id>` (each beat at its middle and at its end). Say in the report what should be seen at the middle and at the end of each beat.
