import { StyleSheet, View } from "react-native";
import { PlayingBars } from "@/components/library/PlayingBars";
import { Text } from "@/components/ui/Text";
import { Fonts } from "@/constants/theme";
import { useColors } from "@/hooks/use-colors";

/**
 * The slot before a track's title: its number, or the equaliser while the
 * player is on it. One slot, not two columns, so titles never shift.
 */
export function TrackIndexSlot({
  number,
  highestNumber,
  numberWidth,
  isCurrent,
  isPlaying,
}: {
  /**
   * Text, such as "II", from a plugin's album groups. A range such as
   * "XIII–XV" wraps after its dash.
   */
  number: number | string;
  /**
   * The list's highest number. Every row's slot is as wide as it, so the
   * covers and titles line up down the list.
   */
  highestNumber: number;
  /**
   * The width of the list's widest number line, from `NumberWidthProbe`, for
   * a list whose numbers aren't all digits. It sets the slot's width in place
   * of `highestNumber`.
   */
  numberWidth?: number;
  isCurrent: boolean;
  isPlaying: boolean;
}) {
  const colors = useColors();
  const label = isCurrent ? (
    <PlayingBars animating={isPlaying} color={colors.brand} />
  ) : (
    <Text
      variant="caption"
      numberOfLines={typeof number === "string" ? 2 : 1}
      style={[styles.number, { color: colors.subtle }]}
    >
      {number}
    </Text>
  );

  if (numberWidth !== undefined) {
    return <View style={[styles.slot, { width: numberWidth }]}>{label}</View>;
  }

  const digits = String(
    typeof number === "number"
      ? Math.max(number, highestNumber)
      : highestNumber,
  ).length;
  return (
    <View style={styles.slot}>
      {/* Unseen, it gives the slot its width. Tabular digits are all one
          width, so zeros as many as the highest number's digits are as wide
          as any number in the list, at any text size. */}
      <Text
        variant="caption"
        style={[styles.number, styles.sizer]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {"0".repeat(digits)}
      </Text>
      <View style={styles.content}>{label}</View>
    </View>
  );
}

/**
 * Measures, unseen, the widest of a list's number lines, such as a plugin's
 * "XXIII–" and "XXIV", in the slot's own type, so it holds at any text size.
 * Roman numerals differ in width, so they're measured rather than counted.
 */
export function NumberWidthProbe({
  lines,
  onWidth,
}: {
  lines: readonly string[];
  onWidth: (width: number) => void;
}) {
  return (
    <View
      style={styles.probe}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Text
        variant="caption"
        style={styles.number}
        onLayout={(event) => onWidth(Math.ceil(event.nativeEvent.layout.width))}
      >
        {lines.join("\n")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    // Two digits' room even in a shorter list; the bars sit in the same box.
    minWidth: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  sizer: {
    opacity: 0,
  },
  content: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  number: {
    ...Fonts.medium,
    fontVariant: ["tabular-nums"],
    textAlign: "center",
  },
  // Out of the layout, so it moves nothing, and sized by its own text alone.
  probe: {
    position: "absolute",
    opacity: 0,
  },
});
