import styled from "@emotion/styled";
import { NavLink } from "react-router-dom";
import { aligned, surface } from "../../styles/dashboard";
import { primary, secondary19 } from "../../styles/abstracts/colors";

export const Navigation = styled.nav`
  ${surface}
  display: flex;
  flex-direction: column;
  gap: 8px;
  @media (max-width: 1100px), (max-height: 560px) {
    flex-direction: row;
    justify-content: space-between;
    gap: 2px;
    padding: 8px;
  }
`;

export const MenuLabel = styled.span`
  color: #626262;
  @media (max-width: 1100px), (max-height: 560px) {
    display: none;
  }
`;

export const MenuLink = styled(NavLink)`
  ${aligned}
  padding: 14px 10px;
  border-radius: 12px;
  color: inherit;
  white-space: nowrap;
  @media (max-width: 850px) {
    flex: 1;
    flex-direction: column;
    gap: 4px;
    padding: 8px 0;
    font-size: 12px;
  }
  @media (max-width: 560px) {
    font-size: 0;
    gap: 0;
    padding: 12px 0;
  }
  &:hover {
    background: ${secondary19};
  }
  &[aria-current="page"] {
    background: ${primary};
    color: white;
    --icon-invert: 1;
  }
`;

export const IconFrame = styled.span`
  display: grid;
  place-content: center;
  width: 20px;
  height: 20px;
  transform: scale(0.833333);
  filter: brightness(0) invert(var(--icon-invert, 0));
`;
