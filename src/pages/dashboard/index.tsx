import { EmptyState } from "../../components/EmptyState";
import { tableOverlay } from "../../components/EmptyState/tableOverlay";
import { groupPayments } from "../../utils/index";
import { primary, yellow02 } from "../../styles/abstracts/colors";
import { useState } from "react";
import { AgGridReact } from "ag-grid-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import * as XLSX from "xlsx";
import { AdminLayout } from "../../components/AdminLayout";
import {
  Card,
  CardTitle,
  Description,
  ExportButton,
  Row,
  TableHeader,
  Title,
  sponsorTheme,
} from "../../components/AdminLayout/styles";
import { DateRangePicker } from "../../components/DateRangePicker";
import { Icon } from "../../components/Icon";

import {
  Metrics,
  MetricCard,
  MetricLabel,
  MetricIcon,
  MetricValue,
  Charts,
  PaymentView,
  FundingPanel,
  Legend,
  LegendItem,
} from "./styles";
import { useGetAllPaymentsQuery } from "../../services/payment";
import { useGetAllEventsQuery } from "../../services/event";
import { useGetAllCategoriesQuery } from "../../services/category";
import { useGetAllSponsorsQuery } from "../../services/sponsor";

export function Dashboard() {
  const { data: payments } = useGetAllPaymentsQuery();
  const { data: events } = useGetAllEventsQuery();
  const { data: categories } = useGetAllCategoriesQuery();
  const { data: users } = useGetAllSponsorsQuery();
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("daily");

  const pounds = (value: number) => "£" + value.toLocaleString("en-GB");
  function fullRange() {
    const dates = payments?.map((payment) => payment.date).sort();
    const today = new Date().toISOString().slice(0, 10);
    return { start: dates?.[0] ?? today, end: dates?.at(-1) ?? today };
  }
  const [range, setRange] = useState(fullRange);
  const { chartData, total, count } = groupPayments(
    payments ?? [],
    range,
    period === "weekly",
  );
  const funding = events?.map((event, index) => ({
    name: "E" + (index + 1),
    title: event.name,
    received: event.raisedAmount,
    remaining: Math.max(0, (event.totalAmount ?? 0) - (event.raisedAmount ?? 0)),
  }));

  const metrics = [
    [
      "Total payments",
      pounds(total),
      "paymentsCard",
      count === 1 ? "1 payment recorded" : count + " payments recorded",
    ],
    [
      "Sponsor events",
      events?.length ?? 0,
      "sponsorEventsCard",
      "Fundraising events",
    ],
    ["Total users", users?.length ?? 0, "usersCard", "Registered accounts"],
    ["Categories", categories?.length ?? 0, "categoriesCard", "Sponsor categories"],
  ] as const;
  const axis = { axisLine: false, tickLine: false, fontSize: 12 };
  const amountAxis = {
    ...axis,
    width: 48,
    tickFormatter: (n: number) => (n ? "£" + n / 1000 + "k" : "£0"),
  };
  const sponsors = users?.slice(0, 5) ?? [];
  const columns = [
    { field: "name", headerName: "Name" },
    { field: "email", headerName: "Email", minWidth: 220 },
    { field: "countryCode", headerName: "Country code" },
    { field: "mobileNumber", headerName: "Mobile number" },
  ] as const;

  function handleExport() {
    const sheet = XLSX.utils.json_to_sheet(
      sponsors!.map((user) => ({
        Name: user.firstName + " " + user.lastName,
        Email: user.emailAddress,
        MobileNumber: user.mobileNumber,
      })),
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, "Sponsors");
    XLSX.writeFile(workbook, "top_sponsors.xlsx");
  }

  return (
    <AdminLayout
      search={search}
      searchLabel="Search sponsor events"
      onSearchChange={setSearch}
    >
      <Row>
        <Title>Sponsor overview</Title>
        <DateRangePicker value={range} onChange={setRange} />
      </Row>
      <Metrics>
        {metrics.map(([title, value, icon, note]) => (
          <MetricCard key={title}>
            <MetricLabel>
              {title}
              <MetricIcon>
                <Icon icon={icon} />
              </MetricIcon>
            </MetricLabel>
            <MetricValue>{value}</MetricValue>
            <Description>{note}</Description>
          </MetricCard>
        ))}
      </Metrics>
      <Charts>
        <Card>
          <Row>
            <CardTitle>Payment analytics</CardTitle>
            <PaymentView
              aria-label="Payment view"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </PaymentView>
          </Row>
          {chartData.length === 0 ? (
            <EmptyState
              size="chart"
              icon="paymentsCard"
              title="No payments found"
              hint={
                payments?.length
                  ? "Try a different date range."
                  : "New payments will appear here."
              }
              action={
                payments?.length
                  ? {
                      label: "Show all dates",
                      onClick: () => setRange(fullRange()),
                    }
                  : undefined
              }
            />
          ) : (
            <ResponsiveContainer width="100%" height={270}>
              <BarChart data={chartData} margin={{ top: 20, right: 8 }}>
                <defs>
                  <pattern
                    id="paymentStripes"
                    width="7"
                    height="7"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(55)"
                  >
                    <rect width="7" height="7" fill={primary} />
                    <rect width="2" height="7" fill="white" fillOpacity={0.1} />
                  </pattern>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="4 4" />
                <XAxis {...axis} dataKey="date" />
                <YAxis {...amountAxis} />
                <Tooltip
                  cursor={false}
                  formatter={(value) => pounds(Number(value))}
                />
                <Bar
                  name="Payments"
                  dataKey="totalAmount"
                  maxBarSize={48}
                  radius={24}
                  fill="url(#paymentStripes)"
                  activeBar={{ fill: primary }}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
        <Card>
          <CardTitle>Event funding</CardTitle>
          <Description>Progress towards each event’s target</Description>
          {funding?.length === 0 ? (
            <EmptyState
              size="chart"
              icon="sponsorEventsCard"
              title="No events yet"
              hint="Add a sponsor event to track funding."
            />
          ) : (
            <FundingPanel>
              <Legend>
                <LegendItem>Received</LegendItem>
                <LegendItem remaining>Remaining</LegendItem>
              </Legend>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={funding} margin={{ top: 14 }}>
                  <CartesianGrid vertical={false} strokeDasharray="4 4" />
                  <XAxis {...axis} dataKey="name" />
                  <YAxis {...amountAxis} />
                  <Tooltip
                    labelFormatter={(_, items) => items[0]?.payload.title}
                    formatter={(value) => pounds(Number(value))}
                  />
                  <Bar
                    name="Received"
                    stackId="target"
                    dataKey="received"
                    fill={yellow02}
                    radius={5}
                    maxBarSize={32}
                  />
                  <Bar
                    name="Remaining"
                    stackId="target"
                    dataKey="remaining"
                    fill={primary}
                    radius={5}
                    maxBarSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </FundingPanel>
          )}
        </Card>
      </Charts>
      <Card>
        <TableHeader>
          <CardTitle>Top 5 sponsors</CardTitle>
          <ExportButton onClick={handleExport}>↓ Export all</ExportButton>
        </TableHeader>
        <AgGridReact
          theme={sponsorTheme}
          rowData={sponsors}
          columnDefs={[...columns]}
          quickFilterText={search}
          overlayComponentSelector={tableOverlay("sponsors", "usersCard", () =>
            setSearch(""),
          )}
          defaultColDef={{ flex: 1, minWidth: 145 }}
          domLayout="autoHeight"
        />
      </Card>
    </AdminLayout>
  );
}
