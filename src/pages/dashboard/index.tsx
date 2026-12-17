import { groupPayments } from "./paymentAnalytics";
import { primary, yellow02 } from "../../styles/abstracts/colors";
import { useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import * as XLSX from "xlsx";
import { AdminLayout } from "../../components/AdminLayout";
import { Card, CardTitle, Description, ExportButton, Row, TableHeader, Title, sponsorTheme } from "../../components/AdminLayout/styles";
import { DateRangePicker } from "../../components/DateRangePicker";
import { Icon } from "../../components/Icon";
import { categories, events, payments, users } from "../../constants";

import { Metrics, MetricCard, MetricLabel, MetricIcon, MetricValue, Charts, PaymentView, FundingPanel, Legend, LegendItem } from "./styles";

export function Dashboard() {
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("daily");

  const pounds = (value: number) => "£" + value.toLocaleString("en-GB");
  const [range, setRange] = useState(() => {
    const dates = payments.map(payment => payment.date).sort();
    const today = new Date().toISOString().slice(0, 10);
    return { start: dates[0] ?? today, end: dates.at(-1) ?? today };
  });
  const { chartData, total, count } = groupPayments(payments, range, period === "weekly");
  const funding = events.map((event, index) => ({
    name: "E" + (index + 1),
    title: event.title,
    received: event.totalReceived,
    remaining: Math.max(0, event.totalAmount - event.totalReceived),
  }));

  const metrics = [
    ["Total payments", pounds(total), "paymentsCard", count === 1 ? "1 payment recorded" : count + " payments recorded"],
    ["Sponsor events", events.length, "sponsorEventsCard", "Fundraising events"],
    ["Total users", users.length, "usersCard", "Registered accounts"],
    ["Categories", categories.length, "categoriesCard", "Sponsor categories"],
  ] as const;
  const axis = { axisLine: false, tickLine: false, fontSize: 12 };
  const amountAxis = { ...axis, width: 48, tickFormatter: (n: number) => n ? "£" + n / 1000 + "k" : "£0" };
  const sponsors = users.slice(0, 5);
  const columns = [
    { field: "name", headerName: "Name" },
    { field: "email", headerName: "Email", minWidth: 220 },
    { field: "countryCode", headerName: "Country code" },
    { field: "mobileNumber", headerName: "Mobile number" },
  ] as const;

  function handleExport() {
    const sheet = XLSX.utils.json_to_sheet(sponsors.map(user => ({
      Name: user.name, Email: user.email, CountryCode: user.countryCode, MobileNumber: user.mobileNumber,
    })));
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, sheet, "Sponsors");
    XLSX.writeFile(workbook, "top_sponsors.xlsx");
  }

  return (
    <AdminLayout search={search} searchLabel="Search sponsor events" onSearchChange={setSearch}>
      <Row>
        <Title>Sponsor overview</Title>
        <DateRangePicker value={range} onChange={setRange} />
      </Row>
      <Metrics>
        {metrics.map(([title, value, icon, note]) => <MetricCard key={title}>
          <MetricLabel>
            {title}
            <MetricIcon>
              <Icon icon={icon} />
            </MetricIcon>
          </MetricLabel>
          <MetricValue>{value}</MetricValue><Description>{note}</Description>
        </MetricCard>)}
      </Metrics>
      <Charts>
        <Card>
          <Row><CardTitle>Payment analytics</CardTitle>
            <PaymentView aria-label="Payment view" value={period} onChange={event => setPeriod(event.target.value)}>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
            </PaymentView>
          </Row>
          {chartData.length === 0 ? (
            <Description role="status">No payments in this date range.</Description>
          ) : (
            <ResponsiveContainer width="100%" height={270}>
              <BarChart data={chartData} margin={{ top: 20, right: 8 }}>
                <defs><pattern id="paymentStripes" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(55)">
                  <rect width="7" height="7" fill={primary} /><rect width="2" height="7" fill="white" fillOpacity={0.1} />
                </pattern></defs>
                <CartesianGrid vertical={false} strokeDasharray="4 4" />
                <XAxis {...axis} dataKey="date" />
                <YAxis {...amountAxis} />
                <Tooltip cursor={false} formatter={value => pounds(Number(value))} />
                <Bar name="Payments" dataKey="totalAmount" maxBarSize={48} radius={24} fill="url(#paymentStripes)" activeBar={{ fill: primary }} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </Card>
        <Card>
          <CardTitle>Event funding</CardTitle><Description>Progress towards each event’s target</Description>
          <FundingPanel>
            <Legend>
              <LegendItem>Received</LegendItem>
              <LegendItem remaining>Remaining</LegendItem>
            </Legend>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={funding} margin={{ top: 14 }}>
                <CartesianGrid vertical={false} strokeDasharray="4 4" />
                <XAxis {...axis} dataKey="name" /><YAxis {...amountAxis} />
                <Tooltip labelFormatter={(_, items) => items[0]?.payload.title} formatter={value => pounds(Number(value))} />
                <Bar name="Received" stackId="target" dataKey="received" fill={yellow02} radius={5} maxBarSize={32} />
                <Bar name="Remaining" stackId="target" dataKey="remaining" fill={primary} radius={5} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </FundingPanel>
        </Card>
      </Charts>
      <Card>
        <TableHeader><CardTitle>Top 5 sponsors</CardTitle>
          <ExportButton onClick={handleExport}>↓ Export all</ExportButton>
        </TableHeader>
        <AgGridReact theme={sponsorTheme} rowData={sponsors} columnDefs={[...columns]} quickFilterText={search}
          defaultColDef={{ flex: 1, minWidth: 145 }} domLayout="autoHeight" />
      </Card>
    </AdminLayout>
  );
}
