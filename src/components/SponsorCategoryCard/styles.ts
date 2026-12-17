import { surface } from "../../styles/dashboard";
import styled from "@emotion/styled";
import { black } from "../../styles/abstracts/colors";

export const StyledSponsorCategoryCard = styled.div`
  ${surface}
  display: flex;
  padding: 16px;
  min-height: 64px;
  justify-content: space-between;
  align-items: center;

`;

export const SponsorCategoryCardName = styled.p`
  color: ${black};
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
`;

export const SponsorCategoryCardButtons = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
`;
