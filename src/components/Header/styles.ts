import styled from "@emotion/styled";
import { primary } from "../../styles/abstracts/colors";
import { aligned, control, surface } from "../../styles/dashboard";

export const StyledHeader = styled.header`
  ${surface}
  ${aligned}
  grid-column: 1 / -1;
  gap: 24px;
  @media (max-width: 800px) {
    padding: 14px;
    gap: 10px;
  }
`;

export const Logo = styled.span`
  display: flex;
  zoom: 0.67;

  @media (max-width: 480px) {
    zoom: 0.55;
  }
`;

export const SponsorSearch = styled.input`
  ${control}
  margin-left: auto;
  width: min(40%, 390px);
  background: #f8f8f8;
  border: none;
  @media (max-width: 800px) {
    width: 50%;
  }
`;

export const Admin = styled.strong`
  ${aligned}
  font-weight: 600;
  @media (max-width: 800px) {
    display: none;
  }
`;

export const Avatar = styled.span`
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  background: ${primary};
  color: white;
`;
