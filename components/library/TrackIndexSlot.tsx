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
  widestNumber,
  isCurrent,
  isPlaying,
}: {
  /** Text, such as "II", from a plugin's album groups. */
  number: number | string;
  /**
   * The list's highest number. Every row's slot is as wide as it, so the
   * covers and titles line up down the list.
   */
  highestNumber: number;
  /**
   * The list's longest number as text, for a list whose numbers aren't all
   * digits. It sets the slot's width in place of `highestNumber`.
   */
  widestNumber?: string;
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
          as any number in the list, at any text size. */}
      <Text
        variant="caption"
        style={[styles.number, styles.sizer]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {widestNumber ?? "0".repeat(digits)}
      </Text>
      <View style={styles.content}>
        {isCurrent ? (
          <PlayingBars animating={isPlaying} color={colors.brand} />
        ) : (
          <Text
            variant="caption"
            numberOfLines={1}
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
  content: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  number: {
    ...Fonts.medium,
    fontVariant: ["tabular-nums"],
  },
});
