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
  textNumbers,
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
   * Each line of the list's numbers, for a list whose numbers aren't all
   * digits. The widest sets the slot's width in place of `highestNumber`.
   */
  textNumbers?: string[];
  isCurrent: boolean;
  isPlaying: boolean;
}) {
  const colors = useColors();
  const digits = String(
    typeof number === "number"
      ? Math.max(number, highestNumber)
      : highestNumber,
  ).length;
  return (
    <View style={styles.slot}>
      {/* Unseen, it gives the slot its width. Tabular digits are all one
          width, so zeros as many as the highest number's digits are as wide
          as any number in the list, at any text size. Text numbers differ in
          width, so every line is measured, in a box of no height. */}
      {textNumbers ? (
        <View style={styles.textSizer}>
          <Text
            variant="caption"
            style={[styles.number, styles.sizer]}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {textNumbers.join("\n")}
          </Text>
        </View>
      ) : (
        <Text
          variant="caption"
          style={[styles.number, styles.sizer]}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {"0".repeat(digits)}
        </Text>
      )}
      <View style={styles.content}>
        {isCurrent ? (
          <PlayingBars animating={isPlaying} color={colors.brand} />
        ) : (
          <Text
            variant="caption"
            numberOfLines={typeof number === "string" ? 2 : 1}
            style={[styles.number, { color: colors.subtle }]}
          >
            {number}
          </Text>
        )}
      </View>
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
  textSizer: {
    height: 0,
    overflow: "hidden",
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
});
