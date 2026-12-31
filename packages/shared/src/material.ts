import { z } from "zod";
import { checkPath, ImageName, Lesson, LessonCard, Project, Stage, Topic } from "./content-schema.js";

/**
 * Published material: the path and its drawings as data, so a build that is
 * already installed can get new sections, phases, drawings and images.
 */
export const MATERIAL_FORMAT = 1;
/** The pack and all its images together. */
export const MATERIAL_MAX_BYTES = 20 * 1024 * 1024;

export const MaterialVersion = z.string().regex(/^\d+\.\d+\.\d+$/);

/** Negative when `a` is older than `b`, zero when they are the same. */
export function compareVersions(a: string, b: string): number {
  const [left, right] = [a.split(".").map(Number), b.split(".").map(Number)];
  return left[0]! - right[0]! || left[1]! - right[1]! || left[2]! - right[2]!;
}

// ---------------------------------------------------------------------------
// Drawings written as data
// ---------------------------------------------------------------------------

const Tone = z.enum(["accent", "warning", "success", "danger", "primaryBright", "textMuted"]);
/** `box.left`, `box.right`, `box.top`, `box.bottom`, `box.center` or a point. */
const Anchor = z.union([z.string(), z.tuple([z.number(), z.number()])]);
const ids = z.array(z.string());
const tone = Tone.optional();

export type SceneSourceOp =
  | { op: "show" | "write"; ids: string[]; tone?: z.infer<typeof Tone> }
  | { op: "set"; id: string; text: string; tone?: z.infer<typeof Tone> }
  | { op: "send"; text: string; path: z.infer<typeof Anchor>[]; tone?: z.infer<typeof Tone>; keep?: boolean }
  | { op: "link"; from: z.infer<typeof Anchor>; to: z.infer<typeof Anchor>; tone?: z.infer<typeof Tone>; arrow: boolean }
  | { op: "light"; ids: string[]; tone?: z.infer<typeof Tone>; keep?: boolean }
  | { op: "fade"; ids: string[]; to: number }
  | { op: "together"; ops: SceneSourceOp[] };

const SceneSourceOp: z.ZodType<SceneSourceOp> = z.lazy(() =>
  z.discriminatedUnion("op", [
    z.object({ op: z.literal("show"), ids, tone }),
    z.object({ op: z.literal("write"), ids, tone }),
    z.object({ op: z.literal("set"), id: z.string(), text: z.string(), tone }),
    z.object({ op: z.literal("send"), text: z.string(), path: z.array(Anchor).min(1), tone, keep: z.boolean().optional() }),
    z.object({ op: z.literal("link"), from: Anchor, to: Anchor, tone, arrow: z.boolean() }),
    z.object({ op: z.literal("light"), ids, tone, keep: z.boolean().optional() }),
    z.object({ op: z.literal("fade"), ids, to: z.number() }),
    z.object({ op: z.literal("together"), ops: z.array(SceneSourceOp).min(1) })
  ])
);

/** Same shape as `Scene` in the app, which compiles it. */
export const SceneSource = z.object({
  label: z.string().min(1),
  draws: z.array(z.string()),
  boxes: z.record(z.tuple([z.number(), z.number(), z.number(), z.number()]).rest(z.string())),
  shapes: z.record(z.enum(["oval", "diamond"])).optional(),
  free: z
    .record(
      z.union([
        z.tuple([z.string(), z.number(), z.number()]),
        z.tuple([z.string(), z.number(), z.number(), z.number()])
      ])
    )
    .optional(),
  note: z.string().optional(),
  beats: z.array(z.object({ caption: z.string(), ops: z.array(SceneSourceOp) })).min(1)
});
export type SceneSource = z.infer<typeof SceneSource>;

// ---------------------------------------------------------------------------
// The path of a pack: authored content, except that a drawing may be unknown
// ---------------------------------------------------------------------------

const MaterialCard = LessonCard.extend({ visual: z.string().min(1).optional() });
const MaterialLesson = Lesson.extend({ cards: z.array(MaterialCard).min(1).optional() });
export type MaterialLesson = z.infer<typeof MaterialLesson>;
const MaterialTopic = Topic.extend({ lessons: z.array(MaterialLesson).min(1) });
const MaterialStage = Stage.extend({ topics: z.array(MaterialTopic).min(1) });
export type MaterialStage = z.infer<typeof MaterialStage>;
const MaterialPath = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    version: MaterialVersion,
    stages: z.array(MaterialStage).min(1),
    projects: z.array(Project).default([])
  })
  .superRefine(checkPath);
export type MaterialPath = z.infer<typeof MaterialPath>;

/** `material-<version>.json`. */
export const MaterialPack = z
  .object({
    format: z.literal(MATERIAL_FORMAT),
    version: MaterialVersion,
    path: MaterialPath,
    scenes: z.record(SceneSource)
  })
  .refine((pack) => pack.version === pack.path.version, { message: "Pack and path versions differ" });
export type MaterialPack = z.infer<typeof MaterialPack>;

const Sha256 = z.string().regex(/^[0-9a-f]{64}$/);

/** `latest.json`: what is published now and how to check it. */
export const LatestMaterial = z.object({
  format: z.literal(MATERIAL_FORMAT),
  version: MaterialVersion,
  /** Oldest app that understands this material. */
  minApp: MaterialVersion,
  file: z.string().regex(/^material-\d+\.\d+\.\d+\.json$/),
  sha256: Sha256,
  size: z.number().int().positive(),
  images: z.array(z.object({ name: ImageName, sha256: Sha256, size: z.number().int().positive() })),
  notes: z.string()
});
export type LatestMaterial = z.infer<typeof LatestMaterial>;

/** `versions.json`, newest first. */
export const MaterialVersions = z.array(
  z.object({
    version: MaterialVersion,
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    notes: z.string(),
    phases: z.number().int().positive()
  })
);
export type MaterialVersions = z.infer<typeof MaterialVersions>;

/** GET /material and POST /material/apply. */
export const MaterialResponse = z.object({
  version: MaterialVersion,
  status: z.enum(["current", "checking", "ready", "offline", "app-too-old", "failed"]),
  /** Downloaded and waiting to be used; only with `ready`. */
  next: z.object({ version: MaterialVersion, notes: z.string() }).optional()
});
export type MaterialResponse = z.infer<typeof MaterialResponse>;
