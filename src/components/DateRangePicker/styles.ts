import { DayButton, DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import styled from "@emotion/styled";
import { aligned, control } from "../../styles/dashboard";
import { primary, yellow02 } from "../../styles/abstracts/colors";
import { AddButton, ExportButton } from "../AdminLayout/styles";

export const Trigger = styled.button`
  ${aligned}
  ${control}
  cursor: pointer;
  &:hover {
    border-color: ${primary};
  }
  &:focus-visible {
    outline: 2px solid ${primary};
  }
  &::after {
    content: "";
    width: 7px;
    height: 7px;
    border: solid ${primary};
    border-width: 0 1.5px 1.5px 0;
    transform: translateY(-2px) rotate(45deg);
  }
`;

export const Dropdown = styled.div`
  position: fixed;
  inset: auto;
  margin: 0;
  padding: 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: white;
  border: 1px solid #ece6f0;
  border-radius: 18px;
  color: #221b29;
  font-size: 14px;
  box-shadow:
    0 12px 36px #25103322,
    0 2px 6px #2510330a;
  &:popover-open {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
`;

export const Heading = styled.h2`
  ${aligned}
  margin: 0;
  font-size: 19px;
  letter-spacing: -0.04em;
  font-weight: 600;
  &::before {
    content: "";
    width: 4px;
    height: 20px;
    border-radius: 4px;
    background: ${yellow02};
  }
`;

export const Selection = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 8px 0;
  background: #f7f3fa;
  color: ${primary};
  border-radius: 14px;
  text-align: center;
  font-weight: 600;
  font-size: clamp(12px, 3.6vw, 14px);
  font-variant-numeric: tabular-nums;
`;

export const DateLabel = styled.span`
  display: block;
  font-size: 12px;
  font-weight: 400;
  color: #73697b;
  margin-bottom: 3px;
`;

export const Calendar = styled(DayPicker)`
  --rdp-accent-color: ${primary};
  --rdp-accent-background-color: #f0e6f6;
  --rdp-range_middle-color: ${primary};
  --rdp-nav-height: 36px;
  --rdp-weekday-opacity: 1;
  --rdp-weekday-padding: 8px 0 4px;
  --rdp-day-width: calc(100% / 7);
  --rdp-day-height: clamp(32px, 9vw, 36px);
  --rdp-day_button-width: min(100%, var(--rdp-day-height));
  --rdp-day_button-height: var(--rdp-day-height);
  --rdp-selected-border: none;
`;

export const CalendarDay = styled(DayButton)`
  && {
    margin: auto;
    font-size: 14px;
    font-weight: ${({ modifiers }) => (modifiers.selected ? 600 : 400)};
    box-shadow: ${({ modifiers }) => (modifiers.today ? `inset 0 0 0 2px ${yellow02}` : "none")};
  }
  &:hover {
    box-shadow: inset 0 0 0 2px #b993cf;
  }
  &:focus-visible {
    outline: 2px solid ${primary};
    outline-offset: 1px;
  }
`;

export const MonthButton = styled.button`
  && {
    border: 1px solid #eae4ef;
    border-radius: 50%;
    background: white;
  }
  &:hover {
    background: #f7f3fa;
  }
  &:focus-visible {
    outline: 2px solid ${primary};
  }
`;

export const calendarStyles = {
  months: { maxWidth: "100%" },
  month: { width: "100%" },
  month_grid: {
    border: "none",
    borderCollapse: "separate",
    borderSpacing: "0 2px",
  },
  weekday: { color: "#756b7e", fontSize: 12 },
  caption_label: { fontWeight: 600, fontSize: 16 },
  chevron: { width: 17, height: 17 },
} as const;

export const Actions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 10px;
  border-top: 1px solid #eee9f1;
`;

export const Apply = styled(AddButton)`
  font-weight: 600;
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  &:focus-visible {
    outline: 2px solid ${primary};
    outline-offset: 2px;
  }
`;

export const Cancel = styled(ExportButton)`
  &:focus-visible {
    outline: 2px solid ${primary};
  }
`;
