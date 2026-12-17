import { routes } from "../../constants";
import { Icon } from "../Icon";
import { IconFrame, MenuLabel, MenuLink, Navigation } from "./styles";

export function Sidebar() {
  return (
    <Navigation aria-label="Main">
      <MenuLabel>Menu</MenuLabel>
      {routes.map((route) => (
        <MenuLink
          key={route.path}
          to={route.path}
          aria-label={route.text}
          title={route.text}
        >
          <IconFrame>
            <Icon icon={route.icon} />
          </IconFrame>
          {route.text}
        </MenuLink>
      ))}
    </Navigation>
  );
}
