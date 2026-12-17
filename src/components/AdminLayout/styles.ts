import styled from "@emotion/styled";
import { themeQuartz } from "ag-grid-community";
import { aligned, control, surface } from "../../styles/dashboard";
import { primary, secondary19 } from "../../styles/abstracts/colors";

export const Layout = styled.div`
  background: #f6f6f6;
  color: #151515;
  font:
    15px/1.45 Inter,
    Arial,
    sans-serif;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  padding: 22px;
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  gap: 18px 24px;

  @media (max-width: 1100px), (max-height: 560px) {
    grid-template-rows: auto auto minmax(0, 1fr);
    grid-template-columns: minmax(0, 1fr);
  }
  @media (max-width: 800px) {
    padding: 10px;
  }
`;

export const Content = styled.main`
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-auto-rows: max-content;
  align-content: start;
  gap: 22px;
`;

export const Row = styled.div`
  ${aligned}
  justify-content: space-between;
  flex-wrap: wrap;
`;

export const Title = styled.h1`
  margin: 0;
  letter-spacing: -0.04em;
  font-size: 32px;
  font-weight: 500;
  @media (max-width: 800px) {
    font-size: 26px;
  }
`;

export const Card = styled.section`
  &:has([data-empty-state="table"]) {
    --table-empty-height: clamp(360px, 48dvh, 480px);
  }
  ${surface}
  @media (max-width: 800px) {
    padding: 12px;
  }
`;

export const CardTitle = styled.h2`
  margin: 0;
  letter-spacing: -0.04em;
  font-size: 20px;
  font-weight: 600;
`;

export const Description = styled.small`
  display: block;
  color: #626262;
  font-size: 13px;
`;

export const TableHeader = styled(Row)`
  margin-bottom: 18px;
`;

export const ExportButton = styled.button`
  ${control}
  cursor: pointer;
  &:hover {
    background: ${secondary19};
  }
`;

export const sponsorTheme = themeQuartz.withParams({
  wrapperBorder: false,
  autoHeightMinBodyHeight: "var(--table-empty-height, 150px)",
  headerBackgroundColor: "#f8f8fa",
  rowBorder: false,
  rowHeight: 52,
});

export const AddButton = styled.button`
  ${control}
  background: ${primary};
  color: white;
  border-color: ${primary};
  cursor: pointer;
  &:hover {
    filter: brightness(1.12);
  }
`;

export const Collection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 18px;
`;
