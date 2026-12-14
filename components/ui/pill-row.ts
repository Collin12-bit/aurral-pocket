import type { IconKey } from "@/constants/icons";

export type PillRowItem<Id extends string = string> = {
  id: Id;
  label: string;
  count?: number;
  icon?: IconKey;
};

export type PillRowProps<Id extends string = string> = {
  items: readonly PillRowItem<Id>[];
  /** A list makes the pills toggles: a tap on a selected one reaches `onSelect` too. */
  selected: Id | readonly Id[];
  onSelect: (id: Id) => void;
  /** Small for a row inside a page's section rather than at its top. */
  size?: "regular" | "small";
  /**
   * Whether the row scrolls sideways, as a row that may not fit must. A short
   * row that always fits can leave it off: on iOS a scrolling row mounted
   * with a long page, such as an album's, can report no height, and the page
   * then lays the content after it over the pills.
   */
  scrolls?: boolean;
};

export function isPillSelected<Id extends string>(
  selected: Id | readonly Id[],
  id: Id,
): boolean {
  return typeof selected === "string" ? selected === id : selected.includes(id);
}
