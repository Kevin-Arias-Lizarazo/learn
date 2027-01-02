import React, { memo } from "react";
import { Platform, Pressable, StyleSheet, Text, View, type ViewProps } from "react-native";
import { Blocks } from "@learn/shared";
import { sameBlock, scriptText } from "../../../studio/bench";
import { colors, radii, spacing, typography } from "../../../theme";
import { CodeLines } from "../../CodeLines";
import { FAMILY_PAINT, FamilyIcon } from "./family";

type Block = Blocks.Block;
type Slot = Blocks.Slot;

/** What can be done with a block where it is; the same object while the program is seen. */
export interface BlockHost {
  /** So it can be brought into sight and take the focus. */
  hold: (path: string, node: React.ComponentRef<typeof View> | null) => void;
  choose: (path: string) => void;
  openValue: (path: string, slot: string) => void;
  openScript: (path: string) => void;
  /** Only with a keyboard, on the web. */
  onKey: (path: string, event: KeyboardEvent) => void;
}

interface Props {
  block: Block;
  /** Path of the chosen block, when it is this one or it is inside. */
  chosen?: string;
  /** The block where the program stopped, in the same way. */
  stopped?: { path: string; message: string };
  host: BlockHost;
}

const TEXTS = ["script", "logic"];
const isIn = (path: string, owner: string) => path === owner || path.startsWith(`${owner}/`);
const onKeys = (host: BlockHost, path: string) =>
  (Platform.OS === "web" ? { onKeyDown: (event: { nativeEvent: KeyboardEvent }) => host.onKey(path, event.nativeEvent) } : {}) as ViewProps;

export function BlockGroup({ blocks, isMain = false, ...look }: Omit<Props, "block"> & { blocks: readonly Block[]; isMain?: boolean }) {
  const { chosen, stopped, host } = look;
  const shown = blocks.filter(({ within }) => within === undefined);
  return (
    <View style={[styles.group, !isMain && styles.inside]}>
      {shown.map((block) =>
        block.kind === "blank" ? (
          <View key={block.path} style={styles.blank} />
        ) : (
          <BlockView
            key={block.path}
            block={block}
            chosen={chosen !== undefined && isIn(chosen, block.path) ? chosen : undefined}
            stopped={stopped && isIn(stopped.path, block.path) ? stopped : undefined}
            host={host}
          />
        )
      )}
      {!isMain && shown.every(({ kind }) => kind === "blank") ? <Text style={styles.empty}>vacío</Text> : null}
    </View>
  );
}

/** One block with what it has inside. It is only drawn again when its lines or what is marked in it change. */
export const BlockView = memo(
  function BlockView({ block, chosen, stopped, host }: Props) {
    const { path, kind, family, bodies, note, needs, uses, wrong } = block;
    const isChosen = chosen === path;
    const isStopped = stopped?.path === path;
    const paint = FAMILY_PAINT[family];
    const names = Blocks.slotNames(block);
    return (
      <View style={[styles.block, { backgroundColor: paint.fill, borderColor: paint.edge }, kind === "comment" && styles.comment, isStopped && styles.stopped, isChosen && styles.chosen]}>
        <View style={styles.head} {...onKeys(host, path)}>
          <Pressable
            ref={(node) => host.hold(path, node)}
            onPress={() => host.choose(path)}
            focusable
            accessibilityRole="button"
            accessibilityLabel={`${Blocks.fullNameOf(block)}${isStopped ? ". El programa se cortó acá" : ""}`}
            accessibilityState={{ selected: isChosen }}
            aria-pressed={isChosen}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.icon}>
            <FamilyIcon family={family} />
          </View>
          {TEXTS.includes(kind) ? (
            <Pressable
              onPress={() => host.openScript(path)}
              focusable
              accessibilityRole="button"
              accessibilityLabel={`Cambiar el pseudocódigo del script de la línea ${block.line}`}
              style={styles.script}
            >
              <CodeLines lines={(scriptText(block).text || "Tocá para escribir").split("\n")} color={colors.text} />
            </Pressable>
          ) : (
            <Parts parts={block.parts} path={path} names={names} isChosen={isChosen} host={host} />
          )}
          {uses?.length ? <Text style={styles.aside}>{`usa ${uses.join(", ")}`}</Text> : null}
          {note ? <Text style={styles.aside}>{`// ${note}`}</Text> : null}
          {needs ? <Text style={styles.warning}>{`Falta IMPORTAR ${needs}`}</Text> : null}
          {wrong ? <Text style={styles.warning}>{wrong}</Text> : null}
        </View>
        {isStopped ? <Text style={styles.problem}>{stopped.message}</Text> : null}
        {bodies.map((body, which) => (
          <View key={body.path}>
            {which > 0 ? <Text style={styles.middle}>SI NO</Text> : null}
            <BlockGroup blocks={body.blocks} chosen={chosen} stopped={stopped} host={host} />
          </View>
        ))}
        {bodies.length > 0 ? <View style={styles.foot} /> : null}
      </View>
    );
  },
  (a, b) => a.chosen === b.chosen && a.stopped?.path === b.stopped?.path && a.stopped?.message === b.stopped?.message && a.host === b.host && sameBlock(a.block, b.block)
);

interface PartsProps {
  parts: readonly Blocks.Part[];
  path: string;
  names: Map<string, string>;
  isChosen: boolean;
  host: BlockHost;
}

function Parts({ parts, ...rest }: PartsProps) {
  return parts.map((part, at) => {
    if (typeof part === "string") {
      return part === "." ? null : (
        <Text key={at} style={styles.words}>
          {part}
        </Text>
      );
    }
    return (
      <React.Fragment key={at}>
        {part.label ? <Text style={styles.label}>{part.label}</Text> : null}
        <ValueView slot={part} {...rest} />
      </React.Fragment>
    );
  });
}

function ValueView({ slot, ...rest }: Omit<PartsProps, "parts"> & { slot: Slot }) {
  const { path, names, isChosen, host } = rest;
  const { id, value, takes, strange } = slot;
  const isBlock = value.parts.length > 0;
  const said = isBlock ? Blocks.sentence(value.parts) : Blocks.saidOf(slot);
  const button = {
    onPress: () => host.openValue(path, id),
    // Going over the blocks with Tab does not stop in each value, only in those of the chosen one.
    tabIndex: isChosen ? (0 as const) : (-1 as const),
    accessibilityRole: "button" as const,
    accessibilityLabel: `${said || "vacío"}: ${names.get(id) ?? ""}`
  };
  const isYesNo = takes === "condition";
  if (isBlock) {
    return (
      <View style={[styles.pill, { backgroundColor: FAMILY_PAINT[value.family].fill }, isYesNo && styles.yesNo]}>
        <Pressable {...button} style={StyleSheet.absoluteFill} />
        <View style={styles.icon}>
          <FamilyIcon family={value.family} />
        </View>
        <Parts parts={value.parts} {...rest} />
      </View>
    );
  }
  return (
    <Pressable {...button} style={styles.touch}>
      <View style={[styles.leaf, isYesNo && styles.yesNo, strange && styles.strange]}>
        <Text style={styles.leafText} numberOfLines={3}>
          {value.kind === "text" ? `“${said}”` : said || " "}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  group: { alignItems: "flex-start", gap: spacing.xs },
  inside: {
    marginLeft: spacing.md,
    minHeight: 34,
    paddingVertical: spacing.xs,
    paddingLeft: spacing.xs,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.sm,
    borderBottomLeftRadius: radii.sm
  },
  blank: { height: spacing.sm },
  empty: { ...typography.caption, color: colors.textMuted, paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  block: { minWidth: 120, maxWidth: "100%", borderRadius: radii.sm, borderWidth: 1, borderBottomWidth: 3 },
  comment: { backgroundColor: "#39405c", borderStyle: "dashed" },
  chosen: { borderColor: "#ffffff", borderWidth: 3 },
  stopped: { borderColor: colors.danger, borderWidth: 3 },
  // What is not a button lets the finger go to the block, that is under it.
  head: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: 6, minHeight: 44, paddingLeft: spacing.sm, paddingRight: spacing.md },
  icon: { width: 28, height: 44, alignItems: "center", justifyContent: "center", pointerEvents: "none" },
  words: { ...typography.bodyStrong, fontSize: 15, lineHeight: 21, color: "#ffffff", flexShrink: 1, pointerEvents: "none" },
  label: { ...typography.caption, color: "#ffffff", pointerEvents: "none" },
  aside: {
    ...typography.caption,
    color: "#ffffff",
    marginVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
    backgroundColor: "#00000033",
    flexShrink: 1,
    pointerEvents: "none"
  },
  warning: {
    ...typography.caption,
    color: "#241800",
    marginVertical: spacing.xs,
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radii.sm,
    backgroundColor: colors.warning,
    flexShrink: 1,
    pointerEvents: "none"
  },
  problem: { ...typography.caption, color: "#2b0610", padding: spacing.sm, backgroundColor: colors.danger },
  middle: { ...typography.bodyStrong, fontSize: 15, color: "#ffffff", paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  foot: { height: spacing.md },
  script: { flex: 1, minWidth: 180, minHeight: 44, justifyContent: "center", marginVertical: spacing.xs, padding: spacing.sm, borderRadius: radii.sm, backgroundColor: "#10152a" },
  // A finger has 44 px although the drawing is lower.
  touch: { minWidth: 44, minHeight: 44, maxWidth: "100%", alignItems: "center", justifyContent: "center", flexShrink: 1 },
  leaf: { minWidth: 32, maxWidth: "100%", minHeight: 32, justifyContent: "center", paddingHorizontal: spacing.sm, borderRadius: 16, backgroundColor: "#ffffff" },
  leafText: { ...typography.bodyStrong, fontSize: 15, lineHeight: 21, color: "#10152a", textAlign: "center" },
  strange: { borderWidth: 2, borderStyle: "dashed", borderColor: colors.warning },
  pill: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    columnGap: spacing.xs,
    maxWidth: "100%",
    minHeight: 44,
    marginVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#ffffff90"
  },
  yesNo: { borderRadius: 6 }
});
