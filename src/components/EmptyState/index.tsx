import { Icon } from "../Icon";
import type { IconNames } from "../../types/icon";
import { Action, Artwork, Container, Heading, Hint, Tile } from "./styles";

interface EmptyStateProps {
  icon: IconNames;
  title: string;
  hint: string;
  action?: { label: string; onClick: () => void };
  size?: "page" | "chart" | "table";
}

export function EmptyState({
  icon,
  title,
  hint,
  action,
  size = "page",
}: EmptyStateProps) {
  return (
    <Container role="status" data-empty-state={size} scale={size}>
      <Artwork aria-hidden="true">
        <Tile>
          <Icon icon={icon} />
        </Tile>
        <Tile accent>
          <Icon
            icon={
              icon === "categoriesCard" ? "sponsorEventsCard" : "categoriesCard"
            }
          />
        </Tile>
      </Artwork>
      <Heading>{title}</Heading>
      <Hint>{hint}</Hint>
      {action && (
        <Action type="button" onClick={action.onClick}>
          {action.label}
        </Action>
      )}
    </Container>
  );
}
