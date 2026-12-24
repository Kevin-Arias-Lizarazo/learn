import type { PathResponse } from "@learn/shared";
import { cubicBezierLength, type Point } from "../visuals/geometry";

/** Persisted snapshot of the roadmap states the learner has already seen. */
export const ROADMAP_SEEN_KEY = "learn.roadmap.seen";

export type RoadmapNodeState =
  | "complete"
  | "in_progress"
  | "available"
  | "locked"
  | "planned";
export type RoadmapNodeKind = "stage" | "planned";

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RoadmapNode {
  id: string;
  title: string;
  description: string;
  kind: RoadmapNodeKind;
  state: RoadmapNodeState;
  /** Known, non-self dependencies in authored order. */
  dependsOn: string[];
  dependents: string[];
  level: number;
  indexInLevel: number;
  /** Global dependency order index (level, then position in level). */
  order: number;
  completedLessons: number;
  totalLessons: number;
  percent: number;
}

export interface RoadmapGraphEdge {
  id: string;
  from: string;
  to: string;
  /** True when the target section is an open playable section. */
  open: boolean;
}

export interface RoadmapGraph {
  nodes: RoadmapNode[];
  edges: RoadmapGraphEdge[];
  levels: string[][];
  crossings: number;
}

export interface RoadmapLayoutNode extends RoadmapNode {
  cx: number;
  cy: number;
  radius: number;
  cell: Rect;
  label: Rect;
  labelLines: string[];
  fontSize: number;
  lineHeight: number;
}

export interface RoadmapLayoutEdge extends RoadmapGraphEdge {
  path: string;
  length: number;
  start: Point;
  control1: Point;
  control2: Point;
  end: Point;
}

export interface RoadmapLayout {
  width: number;
  height: number;
  nodes: RoadmapLayoutNode[];
  edges: RoadmapLayoutEdge[];
  levels: string[][];
  crossings: number;
  fontSize: number;
  lineHeight: number;
}

export type RoadmapIntroStep =
  | {
      kind: "edge";
      id: string;
      delay: number;
      duration: number;
    }
  | {
      kind: "node";
      id: string;
      delay: number;
      duration: number;
    };

export interface RoadmapIntroSchedule {
  steps: RoadmapIntroStep[];
  totalMs: number;
}

export type RoadmapSeen = Record<string, RoadmapNodeState>;

const NODE_STATES: readonly RoadmapNodeState[] = [
  "complete",
  "in_progress",
  "available",
  "locked",
  "planned"
];

const LABEL_GAP = 6;
const ROW_GAP = 44;
const VERTICAL_PADDING = 18;
const EDGE_DURATION = 340;
const NODE_DURATION = 300;
const INTRO_TARGET_MS = 2600;

function sanitizeDependencies(
  raw: readonly string[],
  ids: ReadonlySet<string>,
  selfId: string
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const dep of raw) {
    if (dep === selfId || !ids.has(dep) || seen.has(dep)) continue;
    seen.add(dep);
    result.push(dep);
  }
  return result;
}

function computeLevels(
  nodes: ReadonlyArray<{ id: string; dependsOn: readonly string[] }>
): Map<string, number> {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const levels = new Map<string, number>();
  const visiting = new Set<string>();

  const visit = (id: string): number => {
    const known = levels.get(id);
    if (known !== undefined) return known;
    // A back edge in a cycle contributes nothing instead of recursing forever.
    if (visiting.has(id)) return 0;
    visiting.add(id);
    let level = 0;
    const node = byId.get(id);
    if (node) {
      for (const dep of node.dependsOn) {
        if (!byId.has(dep)) continue;
        level = Math.max(level, visit(dep) + 1);
      }
    }
    visiting.delete(id);
    levels.set(id, level);
    return level;
  };

  for (const node of nodes) visit(node.id);
  return levels;
}

/** Count edge crossings between pairs of layers using the current layer order. */
export function countCrossings(
  levels: ReadonlyArray<ReadonlyArray<string>>,
  edges: ReadonlyArray<{ from: string; to: string }>
): number {
  const positions = new Map<string, { layer: number; index: number }>();
  levels.forEach((layer, layerIndex) => {
    layer.forEach((id, index) => {
      positions.set(id, { layer: layerIndex, index });
    });
  });
  let crossings = 0;
  for (let i = 0; i < edges.length; i += 1) {
    const a = edges[i]!;
    const ap = positions.get(a.from);
    const at = positions.get(a.to);
    if (!ap || !at) continue;
    for (let j = i + 1; j < edges.length; j += 1) {
      const b = edges[j]!;
      const bp = positions.get(b.from);
      const bt = positions.get(b.to);
      if (!bp || !bt) continue;
      if (ap.layer !== bp.layer || at.layer !== bt.layer) continue;
      if (ap.index === bp.index || at.index === bt.index) continue;
      if ((ap.index < bp.index) !== (at.index < bt.index)) crossings += 1;
    }
  }
  return crossings;
}

function orderLayers(
  levels: Map<string, number>,
  inputNodes: ReadonlyArray<{ id: string; dependsOn: readonly string[] }>,
  edges: ReadonlyArray<{ from: string; to: string }>
): { layers: string[][]; crossings: number } {
  const maxLevel = Math.max(0, ...Array.from(levels.values()));
  let layers: string[][] = Array.from({ length: maxLevel + 1 }, () => []);
  for (const node of inputNodes) {
    const level = levels.get(node.id) ?? 0;
    layers[level]!.push(node.id);
  }

  const positionMap = (source: string[][]) => {
    const positions = new Map<string, number>();
    source.forEach((layer) => {
      layer.forEach((id, index) => positions.set(id, index));
    });
    return positions;
  };

  const sortLayer = (
    target: string[][],
    layerIndex: number,
    neighbors: (id: string) => string[]
  ): void => {
    const layer = target[layerIndex];
    if (!layer || layer.length <= 1) return;
    const positions = positionMap(target);
    const scored = layer.map((id, index) => {
      const related = neighbors(id)
        .map((neighbor) => positions.get(neighbor))
        .filter((value): value is number => value !== undefined);
      const barycenter =
        related.length > 0
          ? related.reduce((sum, value) => sum + value, 0) / related.length
          : index;
      return { id, barycenter, index };
    });
    scored.sort((a, b) => a.barycenter - b.barycenter || a.index - b.index);
    target[layerIndex] = scored.map((item) => item.id);
  };

  const parentsOf = (id: string) =>
    edges.filter((edge) => edge.to === id).map((edge) => edge.from);
  const childrenOf = (id: string) =>
    edges.filter((edge) => edge.from === id).map((edge) => edge.to);

  const downPass = (target: string[][]) => {
    for (let layer = 1; layer < target.length; layer += 1) {
      sortLayer(target, layer, parentsOf);
    }
  };
  const upPass = (target: string[][]) => {
    for (let layer = target.length - 2; layer >= 0; layer -= 1) {
      sortLayer(target, layer, childrenOf);
    }
  };
  const clone = (source: string[][]) => source.map((layer) => [...layer]);

  downPass(layers);
  let crossings = countCrossings(layers, edges);
  if (crossings > 0) {
    const upCandidate = clone(layers);
    upPass(upCandidate);
    const afterUp = countCrossings(upCandidate, edges);
    if (afterUp < crossings) {
      layers = upCandidate;
      crossings = afterUp;
    }
  }
  if (crossings > 0) {
    const downCandidate = clone(layers);
    downPass(downCandidate);
    const afterDown = countCrossings(downCandidate, edges);
    if (afterDown < crossings) {
      layers = downCandidate;
      crossings = afterDown;
    }
  }
  return { layers, crossings };
}

export function buildRoadmapGraph(path: PathResponse): RoadmapGraph {
  const rawNodes: Array<{
    id: string;
    title: string;
    description: string;
    kind: RoadmapNodeKind;
    dependsOn: string[];
    completedLessons: number;
    totalLessons: number;
    unlocked: boolean;
  }> = [];
  const ids = new Set<string>();

  for (const stage of path.stages) {
    if (ids.has(stage.stageId)) continue;
    ids.add(stage.stageId);
    rawNodes.push({
      id: stage.stageId,
      title: stage.title,
      description: stage.description,
      kind: "stage",
      dependsOn: [],
      completedLessons: stage.completedLessons,
      totalLessons: stage.totalLessons,
      unlocked: stage.unlocked
    });
  }
  for (const item of path.planned) {
    if (ids.has(item.id)) continue;
    ids.add(item.id);
    rawNodes.push({
      id: item.id,
      title: item.title,
      description: item.description,
      kind: "planned",
      dependsOn: [],
      completedLessons: 0,
      totalLessons: 0,
      unlocked: false
    });
  }

  const rawDepends = new Map<string, string[]>();
  for (const stage of path.stages) {
    if (rawDepends.has(stage.stageId)) continue;
    rawDepends.set(stage.stageId, sanitizeDependencies(stage.dependsOn, ids, stage.stageId));
  }
  for (const item of path.planned) {
    if (rawDepends.has(item.id)) continue;
    rawDepends.set(item.id, sanitizeDependencies(item.dependsOn, ids, item.id));
  }
  for (const node of rawNodes) {
    node.dependsOn = rawDepends.get(node.id) ?? [];
  }

  const dependents = new Map<string, string[]>();
  for (const node of rawNodes) {
    for (const dep of node.dependsOn) {
      const list = dependents.get(dep) ?? [];
      list.push(node.id);
      dependents.set(dep, list);
    }
  }

  const levels = computeLevels(rawNodes);
  const edges: RoadmapGraphEdge[] = [];
  for (const node of rawNodes) {
    for (const dep of node.dependsOn) {
      edges.push({
        id: `${dep}->${node.id}`,
        from: dep,
        to: node.id,
        open: false
      });
    }
  }

  const { layers, crossings } = orderLayers(levels, rawNodes, edges);

  const rawById = new Map(rawNodes.map((node) => [node.id, node]));
  const orderedRaw: Array<{
    raw: (typeof rawNodes)[number];
    level: number;
    indexInLevel: number;
    order: number;
  }> = [];
  layers.forEach((layer, level) => {
    layer.forEach((id, indexInLevel) => {
      const raw = rawById.get(id);
      if (!raw) return;
      orderedRaw.push({
        raw,
        level,
        indexInLevel,
        order: orderedRaw.length
      });
    });
  });

  const nodes: RoadmapNode[] = orderedRaw.map(({ raw, level, indexInLevel, order }) => {
    const total = raw.totalLessons;
    const completed = raw.completedLessons;
    let state: RoadmapNodeState;
    if (raw.kind === "planned") {
      state = "planned";
    } else if (!raw.unlocked) {
      state = "locked";
    } else if (total > 0 && completed >= total) {
      state = "complete";
    } else {
      state = "available";
    }
    return {
      id: raw.id,
      title: raw.title,
      description: raw.description,
      kind: raw.kind,
      state,
      dependsOn: raw.dependsOn,
      dependents: dependents.get(raw.id) ?? [],
      level,
      indexInLevel,
      order,
      completedLessons: completed,
      totalLessons: total,
      percent: total > 0 ? Math.round((Math.max(0, completed) / total) * 100) : 0
    };
  });

  // The first unlocked incomplete section in dependency order is where the learner is.
  let currentAssigned = false;
  for (const node of nodes) {
    if (node.kind !== "stage" || node.state !== "available") continue;
    if (!currentAssigned) {
      node.state = "in_progress";
      currentAssigned = true;
    }
  }

  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  for (const edge of edges) {
    const target = nodeById.get(edge.to);
    edge.open =
      target !== undefined && target.kind === "stage" && target.state !== "locked";
  }

  return { nodes, edges, levels: layers, crossings };
}

function sanitizeWidth(width: number): number {
  if (!Number.isFinite(width) || width <= 0) return 320;
  return Math.max(280, Math.round(width));
}

function wrapLines(
  text: string,
  maxChars: number
): string[] {
  const limit = Math.max(1, Math.floor(maxChars));
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [text];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
      continue;
    }
    if (`${current} ${word}`.length <= limit) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function formatPoint(value: number): string {
  return String(Number(value.toFixed(2)));
}

export function layoutRoadmap(graph: RoadmapGraph, viewportWidth: number): RoadmapLayout {
  const width = sanitizeWidth(viewportWidth);
  const sidePadding =
    width < 360 ? 8 : width < 520 ? 12 : width < 800 ? 24 : 48;
  const innerWidth = width - sidePadding * 2;
  const maxPerLevel = Math.max(
    1,
    ...graph.levels.map((layer) => layer.length)
  );
  const cellWidth = innerWidth / maxPerLevel;
  const baseRadius = width < 360 ? 22 : width < 480 ? 26 : 32;
  const radius = Math.min(baseRadius, cellWidth * 0.28);
  const labelWidth = Math.min(cellWidth - 4, 220);
  const fontSize = width < 360 ? 11 : width < 480 ? 12 : 13;
  const lineHeight = fontSize + 4;
  const stateLineHeight = fontSize + 4;
  const approximateCharWidth = fontSize * 0.6;
  const maxChars = Math.max(1, Math.floor(labelWidth / approximateCharWidth));

  const byId = new Map(graph.nodes.map((node) => [node.id, node]));
  const layoutNodes: RoadmapLayoutNode[] = [];
  const layoutById = new Map<string, RoadmapLayoutNode>();
  let rowTop = VERTICAL_PADDING;

  graph.levels.forEach((layer) => {
    const layerNodes = layer
      .map((id) => byId.get(id))
      .filter((node): node is RoadmapNode => node !== undefined);
    if (layerNodes.length === 0) return;
    const totalWidth = layerNodes.length * cellWidth;
    const startX = (width - totalWidth) / 2;

    const labelLinesById = new Map<string, string[]>();
    let maxLabelHeight = 0;
    layerNodes.forEach((node) => {
      const labelLines = wrapLines(node.title, maxChars);
      labelLinesById.set(node.id, labelLines);
      // Reserve one extra line so real font metrics can never collide with the next row.
      const labelHeight =
        (labelLines.length + 1) * lineHeight + stateLineHeight;
      maxLabelHeight = Math.max(maxLabelHeight, labelHeight);
    });

    const rowHeight = radius * 2 + LABEL_GAP + maxLabelHeight;
    layerNodes.forEach((node, index) => {
      const cellX = startX + index * cellWidth;
      const cx = cellX + cellWidth / 2;
      const cy = rowTop + radius;
      const labelLines = labelLinesById.get(node.id) ?? [node.title];
      const labelHeight =
        (labelLines.length + 1) * lineHeight + stateLineHeight;
      const labelX = cx - labelWidth / 2;
      const labelY = cy + radius + LABEL_GAP;
      const layoutNode: RoadmapLayoutNode = {
        ...node,
        cx,
        cy,
        radius,
        cell: {
          x: cellX,
          y: rowTop,
          width: cellWidth,
          height: rowHeight
        },
        label: {
          x: labelX,
          y: labelY,
          width: labelWidth,
          height: labelHeight
        },
        labelLines,
        fontSize,
        lineHeight
      };
      layoutNodes.push(layoutNode);
      layoutById.set(node.id, layoutNode);
    });

    rowTop += rowHeight + ROW_GAP;
  });

  const height = Math.max(rowTop - ROW_GAP + VERTICAL_PADDING, 120);

  const layoutEdges: RoadmapLayoutEdge[] = [];
  for (const edge of graph.edges) {
    const from = layoutById.get(edge.from);
    const to = layoutById.get(edge.to);
    if (!from || !to) continue;
    const start: Point = [from.cx, from.cy + from.radius];
    const end: Point = [to.cx, to.cy - to.radius];
    const dy = end[1] - start[1];
    let c1x = start[0];
    let c2x = end[0];
    const span = Math.abs(to.level - from.level);
    if (span > 1) {
      const outwardSide = start[0] >= width / 2 ? 1 : -1;
      const margin = Math.min(18, width * 0.05);
      const outward =
        outwardSide > 0
          ? Math.min(width - margin, Math.max(start[0], end[0]) + width * 0.12)
          : Math.max(margin, Math.min(start[0], end[0]) - width * 0.12);
      c1x = outward;
      c2x = outward;
    }
    const control1: Point = [c1x, start[1] + dy * 0.4];
    const control2: Point = [c2x, end[1] - dy * 0.4];
    const length = cubicBezierLength(start, control1, control2, end);
    const path =
      `M ${formatPoint(start[0])} ${formatPoint(start[1])} ` +
      `C ${formatPoint(control1[0])} ${formatPoint(control1[1])} ` +
      `${formatPoint(control2[0])} ${formatPoint(control2[1])} ` +
      `${formatPoint(end[0])} ${formatPoint(end[1])}`;
    layoutEdges.push({
      ...edge,
      path,
      length,
      start,
      control1,
      control2,
      end
    });
  }

  return {
    width,
    height,
    nodes: layoutNodes,
    edges: layoutEdges,
    levels: graph.levels.map((layer) => [...layer]),
    crossings: graph.crossings,
    fontSize,
    lineHeight
  };
}

export function buildRoadmapLayout(
  path: PathResponse,
  viewportWidth: number
): RoadmapLayout {
  return layoutRoadmap(buildRoadmapGraph(path), viewportWidth);
}

export function buildIntroSchedule(graph: RoadmapGraph): RoadmapIntroSchedule {
  const orderById = new Map(graph.nodes.map((node) => [node.id, node.order]));
  const sortedEdges = [...graph.edges].sort((a, b) => {
    const at = orderById.get(a.to) ?? 0;
    const bt = orderById.get(b.to) ?? 0;
    if (at !== bt) return at - bt;
    return (orderById.get(a.from) ?? 0) - (orderById.get(b.from) ?? 0);
  });
  const gap =
    sortedEdges.length > 1
      ? Math.max(
          90,
          Math.floor(
            (INTRO_TARGET_MS - EDGE_DURATION - NODE_DURATION) /
              (sortedEdges.length - 1)
          )
        )
      : 0;

  const edgeDelays = new Map<string, number>();
  const steps: RoadmapIntroStep[] = [];
  sortedEdges.forEach((edge, index) => {
    const delay = index * gap;
    edgeDelays.set(edge.id, delay);
    steps.push({
      kind: "edge",
      id: edge.id,
      delay,
      duration: EDGE_DURATION
    });
  });

  let totalMs = 0;
  for (const edge of sortedEdges) {
    totalMs = Math.max(totalMs, (edgeDelays.get(edge.id) ?? 0) + EDGE_DURATION);
  }

  for (const node of graph.nodes) {
    const incoming = graph.edges.filter((edge) => edge.to === node.id);
    const delay =
      incoming.length > 0
        ? Math.max(
            ...incoming.map(
              (edge) => (edgeDelays.get(edge.id) ?? 0) + EDGE_DURATION - 80
            )
          )
        : 0;
    steps.push({
      kind: "node",
      id: node.id,
      delay,
      duration: NODE_DURATION
    });
    totalMs = Math.max(totalMs, delay + NODE_DURATION);
  }

  return { steps, totalMs };
}

export function roadmapStateLabel(state: RoadmapNodeState): string {
  switch (state) {
    case "complete":
      return "Completada";
    case "in_progress":
      return "En curso · Estás acá";
    case "available":
      return "Disponible";
    case "locked":
      return "Bloqueada";
    case "planned":
      return "Próximamente";
  }
}

function joinNames(names: readonly string[]): string {
  if (names.length === 0) return "";
  if (names.length === 1) return names[0]!;
  return `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]!}`;
}

export function unlockRequirement(
  node: Pick<RoadmapNode, "dependsOn">,
  nodes: ReadonlyArray<Pick<RoadmapNode, "id" | "title">>
): string {
  const titles = new Map(nodes.map((item) => [item.id, item.title]));
  const names = node.dependsOn
    .map((id) => titles.get(id) ?? id)
    .filter((name) => name.length > 0);
  if (names.length === 0) return "Se abre desde el inicio";
  return `Se abre al completar ${joinNames(names)}`;
}

export function roadmapAccessibilityLabel(
  node: RoadmapNode,
  nodes: readonly RoadmapNode[]
): string {
  const state = roadmapStateLabel(node.state);
  const requirement = unlockRequirement(node, nodes);
  if (node.kind === "planned" || node.state === "planned") {
    return `${state}: ${node.title}. ${node.description}. ${requirement}`;
  }
  return `${state}: ${node.title}. ${node.completedLessons} de ${node.totalLessons} fases, ${node.percent}%. ${requirement}`;
}

function findCurrentStage(nodes: readonly RoadmapNode[]): RoadmapNode | null {
  return (
    nodes.find((node) => node.kind === "stage" && node.state === "in_progress") ??
    nodes.find((node) => node.kind === "stage" && node.state === "available") ??
    nodes.find((node) => node.kind === "stage" && node.state === "complete") ??
    null
  );
}

function findUnlockTarget(
  start: RoadmapNode,
  nodes: readonly RoadmapNode[],
  seen: Set<string>
): RoadmapNode | null {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  for (const depId of start.dependsOn) {
    if (seen.has(depId)) continue;
    seen.add(depId);
    const dep = byId.get(depId);
    if (!dep) continue;
    if (dep.kind === "stage") {
      if (dep.state === "in_progress" || dep.state === "available") return dep;
      if (dep.state === "locked") {
        const deeper = findUnlockTarget(dep, nodes, seen);
        if (deeper) return deeper;
      }
    } else {
      const deeper = findUnlockTarget(dep, nodes, seen);
      if (deeper) return deeper;
    }
  }
  return null;
}

export function sheetAction(
  node: RoadmapNode,
  nodes: readonly RoadmapNode[]
): { label: string; targetStageId: string } | null {
  if (node.kind === "stage" && node.state !== "locked" && node.state !== "planned") {
    return { label: "Ir a la sección", targetStageId: node.id };
  }
  if (node.kind === "stage") {
    const target =
      findUnlockTarget(node, nodes, new Set([node.id])) ?? findCurrentStage(nodes);
    return target
      ? { label: "Ir a la sección que la desbloquea", targetStageId: target.id }
      : null;
  }
  const current = findCurrentStage(nodes);
  return current
    ? { label: "Ir a la sección actual", targetStageId: current.id }
    : null;
}

export function snapshotRoadmapSeen(
  nodes: readonly Pick<RoadmapNode, "id" | "state">[]
): RoadmapSeen {
  const snapshot: RoadmapSeen = {};
  for (const node of nodes) snapshot[node.id] = node.state;
  return snapshot;
}

export function serializeRoadmapSeen(
  nodes: readonly Pick<RoadmapNode, "id" | "state">[]
): string {
  return JSON.stringify(snapshotRoadmapSeen(nodes));
}

export function parseRoadmapSeen(raw: string | null): RoadmapSeen | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const seen: RoadmapSeen = {};
    for (const [id, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === "string" && NODE_STATES.includes(value as RoadmapNodeState)) {
        seen[id] = value as RoadmapNodeState;
      }
    }
    return seen;
  } catch {
    return null;
  }
}

export function detectNewlyUnlocked(
  previous: RoadmapSeen | null,
  nodes: readonly Pick<RoadmapNode, "id" | "kind" | "state">[]
): string[] {
  if (!previous) return [];
  const newly: string[] = [];
  for (const node of nodes) {
    if (node.kind !== "stage") continue;
    if (node.state === "locked" || node.state === "planned") continue;
    const before = previous[node.id];
    if (before === "locked" || before === "planned") newly.push(node.id);
  }
  return newly;
}
