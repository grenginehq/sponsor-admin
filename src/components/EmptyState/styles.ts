import styled from "@emotion/styled";
import { primary } from "../../styles/abstracts/colors";

export const Container = styled.div<{ scale: "page" | "chart" | "table" }>`
  --art-height: ${({ scale }) => ({ page: "192px", chart: "120px", table: "168px" })[scale]};
  --cell: ${({ scale }) => ({ page: "48px", chart: "36px", table: "48px" })[scale]};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: ${({ scale }) => ({ page: "min(56dvh, 580px)", chart: "270px", table: "0" })[scale]};
  gap: 10px;
  text-align: center;
  font:
    ${({ scale }) => (scale === "table" ? "16px" : "14px")} / 1.4 Inter,
    Arial,
    sans-serif;
  white-space: normal;
  pointer-events: auto;
`;

export const Artwork = styled.div`
  position: relative;
  width: min(calc(var(--cell) * 8), 100%);
  height: var(--art-height);
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-position: center;
    background-image:
      linear-gradient(
        transparent calc(50% - 0.5px),
        #dedce3 calc(50% - 0.5px) calc(50% + 0.5px),
        transparent calc(50% + 0.5px)
      ),
      linear-gradient(
        90deg,
        transparent calc(50% - 0.5px),
        #dedce3 calc(50% - 0.5px) calc(50% + 0.5px),
        transparent calc(50% + 0.5px)
      );
    background-size: var(--cell) var(--cell);
    mask-image: radial-gradient(ellipse, black 12%, transparent 72%);
  }
`;

export const Tile = styled.span<{ accent?: boolean }>`
  position: absolute;
  top: ${({ accent }) => (accent ? "calc(50% - var(--cell))" : "50%")};
  left: ${({ accent }) => (accent ? "calc(50% + var(--cell))" : "calc(50% - 2 * var(--cell))")};
  width: var(--cell);
  height: var(--cell);
  display: grid;
  place-items: center;
  color: ${({ accent }) => (accent ? primary : "#19171c")};
  background: white;
  border: 1px solid #e9e6ec;
  box-shadow: 0 2px 6px #2813320a;
`;

export const Heading = styled.h3`
  margin: 0;
  font-size: clamp(16px, calc(var(--cell) * 0.42), 20px);
  font-weight: 600;
  letter-spacing: -0.025em;
  color: #19171c;
`;

export const Hint = styled.p`
  margin: 0;
  color: #736f79;
`;

export const Action = styled.button`
  padding: 7px 14px;
  border-radius: 8px;
  background: #39383e;
  color: white;
  font: inherit;
  cursor: pointer;
  &:hover {
    background: ${primary};
  }
  &:focus-visible {
    outline: 2px solid ${primary};
    outline-offset: 3px;
  }
`;
