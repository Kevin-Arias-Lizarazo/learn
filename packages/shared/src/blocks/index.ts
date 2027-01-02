/**
 * Programs as blocks: another way of seeing and changing their text, that is
 * the truth. There is nothing of a screen here: each platform draws the blocks.
 *
 *     let history = historyOf(startOf(text));           // or newProgram(), or restore(save(edition))
 *     const blocks = blocksOf(edition.text, edition.scripts);
 *     const palette = catalogOf(edition, edition.selected);
 *     const next = add(edition, palette[0], { place: { body: "", at: 0 } });
 *     if (next.problem) show(next.problem);             // nothing changed
 *     else history = record(history, next);             // next.text is the new program
 *
 * Every change takes an `Edition` and gives another. When it cannot be made,
 * the text is the same and `problem` says why; `note` says what is good to
 * know about one that was made. Blocks are found by their `path`, slots by
 * their `id`, and both can be other ones after a change.
 */

// The text as blocks.
export { allBlocks, blockAt, blocksOf, needsStart, textOf, type Block, type Body, type Goes, type Holds, type Script } from "./tree.js";
export { slotsOf, type Part, type Slot, type Takes, type Value } from "./read.js";
export { eventsOf, FAMILIES, type Family } from "./words.js";

// What can be added, and how each one looks before it is in the program.
export { catalogOf, previewsOf, type Entry } from "./catalog.js";
export { searchEntries, type Search } from "./search.js";

// How things are called, also to be heard.
export { fullNameOf, nameOf, placeName, saidOf, sentence, slotNames } from "./say.js";

// Where things can go, before trying.
export { canFill, endOf, fits, fitsSlot, isHere, slotAt, valueOf, type Place, type SlotPlace } from "./edit.js";

// Changes.
export { add, begin, hold, loosePieces, newProgram, type Target } from "./add.js";
export {
  askToRemove,
  carry,
  change,
  drop,
  duplicate,
  fill,
  grow,
  growUses,
  importModule,
  insert,
  listen,
  move,
  otherwise,
  quoted,
  remove,
  rewrite,
  startOf,
  take,
  toBlocks,
  toScript,
  typed,
  wrap,
  type Edition
} from "./edit.js";

// Going back, and keeping the program in the device.
export { historyOf, record, redo, undo, type History } from "./edit.js";
export { restore, save } from "./keep.js";
