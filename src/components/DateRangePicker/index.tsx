import { useEffect, useId, useRef, useState } from "react";
import type {
  CustomComponents,
  DateRange as CalendarRange,
} from "react-day-picker";
import { Icon } from "../Icon";
import { IconFrame } from "../Sidebar/styles";
import {
  Actions,
  Apply,
  Calendar,
  Cancel,
  DateLabel,
  Dropdown,
  Heading,
  Selection,
  Trigger,
  CalendarDay,
  MonthButton,
  calendarStyles,
} from "./styles";

const calendarComponents: Partial<CustomComponents> = {
  DayButton: (props) => <CalendarDay {...props} />,
  PreviousMonthButton: (props) => <MonthButton {...props} />,
  NextMonthButton: (props) => <MonthButton {...props} />,
};

export type DateRange = { start: string; end: string };

interface Props {
  value: DateRange;
  onChange: (range: DateRange) => void;
}

const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function DateRangePicker({ value, onChange }: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState<CalendarRange>();
  const [month, setMonth] = useState(() => new Date(value.start));

  useEffect(() => {
    const panel = dropdown.current;
    function dismiss(event: Event) {
      if (event.target instanceof Node && panel?.contains(event.target)) return;
      if (panel?.matches(":popover-open")) panel.hidePopover();
    }
    window.addEventListener("resize", dismiss);
    window.addEventListener("scroll", dismiss, true);
    return () => {
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("scroll", dismiss, true);
    };
  }, []);

  function prepareDropdown() {
    const panel = dropdown.current;
    const button = trigger.current;
    if (!panel || !button || panel.matches(":popover-open")) return;

    const rect = button.getBoundingClientRect();
    const width = Math.min(360, window.innerWidth - 24);
    const left = Math.max(
      12,
      Math.min(rect.right - width, window.innerWidth - width - 12),
    );
    const below = window.innerHeight - rect.bottom - 20;
    const above = rect.top - 20;
    const openAbove = below < 500 && above > below;
    Object.assign(panel.style, {
      width: width + "px",
      left: left + "px",
      top: openAbove ? "auto" : rect.bottom + 8 + "px",
      bottom: openAbove ? window.innerHeight - rect.top + 8 + "px" : "auto",
      maxHeight: (openAbove ? above : below) + "px",
    });
    panel.scrollTop = 0;
    const from = new Date(value.start);
    setDraft({ from, to: new Date(value.end) });
    setMonth(from);
  }

  function apply(range: CalendarRange) {
    if (!range.from || !range.to) return;
    onChange({
      start: range.from.toISOString().slice(0, 10),
      end: range.to.toISOString().slice(0, 10),
    });
    dropdown.current?.hidePopover();
    trigger.current?.focus({ preventScroll: true });
  }

  function selectRange(range: CalendarRange) {
    setDraft(range);
    if (range.to) apply(range);
  }

  return (
    <>
      <Trigger
        type="button"
        ref={trigger}
        popoverTarget={id}
        onClick={prepareDropdown}
      >
        <IconFrame>
          <Icon icon="calendar" />
        </IconFrame>
        {formatter.format(new Date(value.start))} –{" "}
        {formatter.format(new Date(value.end))}
      </Trigger>
      <Dropdown
        id={id}
        ref={dropdown}
        popover="auto"
        role="group"
        aria-label="Payment date range"
      >
        <Heading>Payment date range</Heading>
        <Selection aria-live="polite">
          <div>
            <DateLabel>Start date</DateLabel>
            {draft?.from && formatter.format(draft.from)}
          </div>
          <span aria-hidden="true">→</span>
          <div>
            <DateLabel>End date</DateLabel>
            {draft?.to ? formatter.format(draft.to) : "Select a date"}
          </div>
        </Selection>
        <Calendar
          navLayout="around"
          components={calendarComponents}
          styles={calendarStyles}
          mode="range"
          required
          resetOnSelect
          timeZone="UTC"
          weekStartsOn={1}
          month={month}
          onMonthChange={setMonth}
          selected={draft}
          onSelect={selectRange}
        />
        <Actions>
          <Cancel onClick={() => dropdown.current?.hidePopover()}>
            Cancel
          </Cancel>
          <Apply
            disabled={!draft?.from}
            onClick={() =>
              draft && apply({ from: draft.from, to: draft.to ?? draft.from })
            }
          >
            {draft?.to ? "Apply" : "Apply single day"}
          </Apply>
        </Actions>
      </Dropdown>
    </>
  );
}
