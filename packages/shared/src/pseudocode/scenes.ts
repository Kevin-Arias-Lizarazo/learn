import { z } from "zod";
import { fold } from "./lexer.js";
import { COLOURS, keyName, type PieceView, type WindowView } from "./window.js";

/**
 * What is done to the window of a program and what has to be seen in it, as
 * data, and how each thing is said to the learner.
 */

/** The window itself, in the places where a piece goes. */
export const WINDOW = "@window";
const TYPES = ["texto", "boton", "campo", "dibujo", "lienzo"] as const;

/** The name of the variable of a piece, its type and text (`boton:Gato`) or the window. */
const Ref = z.string().regex(/^(?:@window|[^\s:@]+|(?:texto|boton|campo|dibujo|lienzo):.+)$/s);
const side = z.number().int().positive().max(10_000);

/** What happens; `resize` says the new size. */
export const SceneEvent = z.discriminatedUnion("type", [
  z.object({ type: z.enum(["touch", "near", "drag"]), piece: Ref, x: z.number(), y: z.number() }).strict(),
  z.object({ type: z.literal("write"), piece: Ref, value: z.string() }).strict(),
  z.object({ type: z.literal("key"), key: z.string().refine((key) => keyName(key), { message: "Unknown key" }) }).strict(),
  z.object({ type: z.literal("second") }).strict(),
  z.object({ type: z.literal("resize"), width: side, height: side }).strict()
]);
export type SceneEvent = z.infer<typeof SceneEvent>;

/** How far a mark can be from where it is asked for, when nothing is said. */
export const MARK_WITHIN = 5;
/** A place of a Lienzo, from its corner, where some mark has to pass. */
const MarkPlace = z.object({ x: z.number(), y: z.number(), within: z.number().positive().max(100).optional() }).strict();
export type MarkPlace = z.infer<typeof MarkPlace>;

/** Attributes of a piece or of the window; only the ones that matter. */
const SeenThing = z
  .object({
    type: z.enum(TYPES),
    text: z.string(),
    /** What is written in a Campo. */
    value: z.string(),
    color: z.enum(COLOURS),
    /** True when nothing is said about it. */
    visible: z.boolean(),
    x: z.number(),
    y: z.number(),
    /** How many dots and lines a Lienzo has. */
    marks: z.number().int().nonnegative(),
    /** Each place where a dot or a line has to be; in what was seen, the nearest one to each. */
    marksAt: z.array(MarkPlace).max(20),
    // Of the window
    title: z.string(),
    open: z.boolean(),
    /** All that ESCRIBIR showed. */
    output: z.array(z.string())
  })
  .partial()
  .strict();
export type SeenThing = z.infer<typeof SeenThing>;

const OF_WINDOW = ["title", "open", "color", "output"];
const ONLY_OF_WINDOW = ["title", "open", "output"];

const Seen = z.record(Ref, SeenThing).superRefine((seen, ctx) => {
  const refuse = (message: string) => ctx.addIssue({ code: z.ZodIssueCode.custom, message });
  if (Object.keys(seen).length === 0) refuse("Nothing to see");
  for (const [ref, thing] of Object.entries(seen)) {
    const names = Object.keys(thing);
    if (names.length === 0) refuse(`${ref} has nothing to look at`);
    if (thing.marksAt?.length === 0) refuse(`${ref} has no place for its marks`);
    const alien = names.find((name) => (ref === WINDOW ? !OF_WINDOW.includes(name) : ONLY_OF_WINDOW.includes(name)));
    if (alien) refuse(`${ref} has no ${alien}`);
  }
});
/** What has to be seen, or was seen, of each thing. */
export type Seen = Record<string, SeenThing>;

const SceneStep = z.union([z.object({ send: SceneEvent }).strict(), z.object({ see: Seen }).strict()]);
export type SceneStep = z.infer<typeof SceneStep>;

/** The program is opened, some things happen and some have to be seen. */
export const Scene = z
  .object({
    /** `2026-01-05 10:30:00` when it is not said. */
    clock: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)
      .refine((clock) => !Number.isNaN(clockTime(clock)), { message: "The clock does not exist" })
      .optional(),
    /** What chance gives each time, from 0 to 1 without the 1, again and again; in the middle when it is not said. */
    chance: z.array(z.number().nonnegative().lt(1)).min(1).max(50).optional(),
    /** 360 by 600 when it is not said. */
    size: z.object({ width: side, height: side }).strict().optional(),
    steps: z.array(SceneStep).min(1).max(40)
  })
  .strict()
  .refine(({ steps }) => steps.some((step) => "see" in step), { message: "The scene has nothing to see" });
export type Scene = z.infer<typeof Scene>;

/** A clock of a scene in milliseconds, the same in every time zone. */
export const clockTime = (clock: string) => Date.parse(`${clock.replace(" ", "T")}Z`);

/** What was not seen; `scene` and `step` are counted from 1. */
export const SceneMismatch = z.object({
  scene: z.number().int().positive(),
  step: z.number().int().positive(),
  /** All the ones of the scene up to that one, as the learner may not know them. */
  steps: z.array(SceneStep),
  /** Only what is not so. When a step could not be done, what it needs. */
  expected: z.record(SeenThing),
  /** The same as it was; without the piece when the window does not have it. */
  got: z.record(SeenThing)
});
export type SceneMismatch = z.infer<typeof SceneMismatch>;

// ---------------------------------------------------------------------------
// What is said
// ---------------------------------------------------------------------------

const KIND: Record<PieceView["type"], string> = {
  texto: "texto",
  boton: "botón",
  campo: "campo",
  dibujo: "dibujo",
  lienzo: "lienzo"
};
const quoted = (text: string) => `«${text}»`;
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const list = (parts: string[]) => (parts.length > 1 ? `${parts.slice(0, -1).join(", ")} y ${parts.at(-1)}` : parts.join());

/** The type and the text of a reference that is not a name. */
export function byText(ref: string): { type: PieceView["type"]; text: string } | undefined {
  const at = ref.indexOf(":");
  return at < 0 ? undefined : { type: ref.slice(0, at) as PieceView["type"], text: ref.slice(at + 1) };
}

function nameOf(ref: string): string {
  if (ref === WINDOW) return "la ventana";
  const piece = byText(ref);
  return piece ? `el ${KIND[piece.type]} ${quoted(piece.text)}` : ref;
}

/** Names of the program stay as they are written. */
const sentence = (ref: string, text: string) => (ref === WINDOW || byText(ref) ? upper(text) : text);

/**
 * What a step asks for: "Tocá comer.", "aviso tiene que decir «Hola»". With the
 * window that is seen before it, it also tells what the piece says.
 */
export function stepSentence(step: SceneStep, view?: WindowView): string {
  if ("see" in step) return clauses(step.see, (ref, thing) => asked(ref, thing));
  const { send } = step;
  if (send.type === "second") return "Pasa un segundo.";
  if (send.type === "resize") return `La ventana pasa a medir ${send.width} por ${send.height}.`;
  if (send.type === "key") return `Apretá la tecla ${send.key.replace("_", " ")}.`;
  const who = nameOf(send.piece);
  const piece = view?.pieces.find(({ id }) => id === send.piece);
  const label = piece?.text && fold(piece.text) !== fold(send.piece) ? `, el ${KIND[piece.type]} ${quoted(piece.text)}` : "";
  if (send.type === "write") {
    return `${send.value === "" ? "Borrá lo escrito" : `Escribí ${quoted(send.value)}`} en ${who}${label}.`;
  }
  if (send.type === "touch") return `Tocá ${who}${label}.`;
  if (send.type === "near") return `Acercate ${`a ${who}`.replace(/^a el /, "al ")}${label}.`;
  return `Arrastrá en ${who}, en x ${send.x}, y ${send.y}.`;
}

/** What was seen instead: "aviso dice «Hola»". */
export function gotSentence({ expected, got }: Pick<SceneMismatch, "expected" | "got">): string {
  return clauses(expected, (ref, thing) => seen(ref, thing, got[ref]));
}

function clauses(things: Seen, say: (ref: string, thing: SeenThing) => string[]): string {
  const entries = Object.entries(things);
  return sentence(entries[0]?.[0] ?? "", entries.flatMap(([ref, thing]) => say(ref, thing)).join("; "));
}

const place = ({ x, y }: SeenThing) => [...(x === undefined ? [] : [`x ${x}`]), ...(y === undefined ? [] : [`y ${y}`])].join(", ");
const hasPlace = ({ x, y }: SeenThing) => x !== undefined || y !== undefined;
const places = (all: MarkPlace[]) => list(all.map((one) => `en ${place(one)}`));
const marksOf = (marks: number) => `${marks} ${marks === 1 ? "trazo" : "trazos"}`;

function asked(ref: string, thing: SeenThing): string[] {
  const { type, text, value, color, visible, marks, marksAt, title, open, output } = thing;
  const has = [
    type && `ser un ${KIND[type]}`,
    text !== undefined && (text === "" ? "quedar sin texto" : `decir ${quoted(text)}`),
    value !== undefined && (value === "" ? "quedar vacío" : `tener escrito ${quoted(value)}`),
    title !== undefined && (title === "" ? "quedar sin título" : `llamarse ${quoted(title)}`),
    color && `ser de color ${color}`,
    visible && "verse",
    open !== undefined && `estar ${open ? "abierta" : "cerrada"}`,
    hasPlace(thing) && `estar en ${place(thing)}`,
    marks !== undefined && (marks === 0 ? "quedar sin trazos" : `tener ${marksOf(marks)}`),
    marksAt && `tener un trazo cerca, ${places(marksAt)}`
  ].filter((one) => typeof one === "string");
  const all = [...(has.length > 0 ? [`tiene que ${list(has)}`] : []), ...(visible === false ? ["no tiene que verse"] : [])];
  return [
    ...(all.length > 0 ? [`${nameOf(ref)} ${all.join(" y ")}`] : []),
    ...(output ? [`ESCRIBIR ${output.length > 0 ? `tiene que mostrar ${shown(output)}` : "no tiene que mostrar nada"}`] : [])
  ];
}

function seen(ref: string, wanted: SeenThing, got: SeenThing | undefined): string[] {
  if (!got) return [`${nameOf(ref)} no está en la ventana`];
  const has = [
    wanted.type && got.type && `es un ${KIND[got.type]}`,
    wanted.text !== undefined && (got.text ? `dice ${quoted(got.text)}` : "no dice nada"),
    wanted.value !== undefined && (got.value ? `tiene escrito ${quoted(got.value)}` : "no tiene nada escrito"),
    wanted.title !== undefined && (got.title ? `se llama ${quoted(got.title)}` : "no tiene título"),
    wanted.color && (got.color ? `es de color ${got.color}` : "no tiene color"),
    wanted.visible !== undefined && (got.visible ? "se ve" : "no se ve"),
    wanted.open !== undefined && `está ${got.open ? "abierta" : "cerrada"}`,
    hasPlace(got) && `está en ${place(got)}`,
    wanted.marks !== undefined && (got.marks ? `tiene ${marksOf(got.marks)}` : "no tiene trazos"),
    wanted.marksAt && (got.marksAt?.length ? `tiene el trazo más cercano ${places(got.marksAt)}` : "no tiene trazos")
  ].filter((one) => typeof one === "string");
  return [
    ...(has.length > 0 ? [`${nameOf(ref)} ${list(has)}`] : []),
    ...(wanted.output ? [`ESCRIBIR ${got.output?.length ? `mostró ${shown(got.output)}` : "no mostró nada"}`] : [])
  ];
}

const shown = (lines: string[]) => lines.map(quoted).join(", ");
