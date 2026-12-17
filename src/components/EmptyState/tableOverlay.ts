import type { OverlaySelectorFunc } from "ag-grid-community";
import type { IconNames } from "../../types/icon";
import { EmptyState } from "./index";

export function tableOverlay(
  name: string,
  icon: IconNames,
  clear: () => void,
): OverlaySelectorFunc {
  return ({ overlayType }) => {
    if (overlayType !== "noRows" && overlayType !== "noMatchingRows") return;
    const searching = overlayType === "noMatchingRows";
    return {
      component: EmptyState,
      params: {
        size: "table",
        icon,
        title: searching ? `No matching ${name}` : `No ${name} yet`,
        hint: searching
          ? "Try a different search."
          : `New ${name} will appear here.`,
        action: searching
          ? { label: "Clear search", onClick: clear }
          : undefined,
      },
    };
  };
}
