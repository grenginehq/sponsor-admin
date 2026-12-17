import type { DateRange } from "../components/DateRangePicker";
import type { PaymentDto } from "../types/payment";

const label = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function shiftDays(date: string, days: number) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

export function groupPayments(
  payments: Pick<PaymentDto, "date" | "event">[],
  range: DateRange,
  weekly: boolean,
) {
  let count = 0;
  let total = 0;
  const totals = new Map<string, number>();
  for (const { date, event } of payments) {
    if (date < range.start || date > range.end) continue;
    count++;
    total += (event?.totalAmount ?? 0);
    const start = weekly
      ? shiftDays(date, -((new Date(date).getUTCDay() + 6) % 7))
      : date;
    totals.set(start, (totals.get(start) ?? 0) + (event?.totalAmount ?? 0));
  }

  const chartData = [...totals.keys()].sort().map((start) => {
    const end = weekly ? shiftDays(start, 6) : start;
    const from = start < range.start ? range.start : start;
    const to = end > range.end ? range.end : end;
    return {
      date: label.formatRange(new Date(from), new Date(to)),
      totalAmount: totals.get(start) ?? 0,
    };
  });
  return { chartData, total, count };
}
