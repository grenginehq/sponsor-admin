import styled from "@emotion/styled";
import { aligned, control } from "../../styles/dashboard";
import { primary, secondary19, yellow02 } from "../../styles/abstracts/colors";
import { Card, Row } from "../../components/AdminLayout/styles";

export const MetricIcon = styled.span`
  color: black;
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  background: ${secondary19};
  @media (max-width: 800px) {
    width: 30px;
    height: 30px;
  }
`;

export const Metrics = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`;

export const MetricCard = styled(Card)`
  @media (min-width: 801px) {
    padding: 16px;
  }
`;

export const MetricLabel = styled(Row)`
  color: #444;
  gap: 4px;
  @media (max-width: 800px) {
    font-size: 13px;
  }
`;

export const MetricValue = styled.strong`
  display: block;
  font-size: clamp(26px, 2.7vw, 42px);
  letter-spacing: -0.045em;
  font-weight: 500;
  margin-bottom: 16px;
`;

export const Charts = styled.div`
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  gap: 22px;
  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const PaymentView = styled.select`
  ${control}
  cursor: pointer;
`;

export const FundingPanel = styled.div`
  background: #f7f7f7;
  padding: 14px 8px 4px;
  border-radius: 16px;
  margin-top: 18px;
`;

export const Legend = styled.div`
  ${aligned}
  justify-content: flex-end;
  font-size: 12px;
  padding-right: 8px;
  gap: 6px;
`;

export const LegendItem = styled.span<{ remaining?: boolean }>`
  ${aligned}
  gap: 6px;
  &::before {
    content: "";
    background: ${({ remaining }) => (remaining ? primary : yellow02)};
    width: 10px;
    height: 10px;
    border-radius: 3px;
  }
`;
