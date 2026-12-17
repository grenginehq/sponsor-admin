import { tableOverlay } from "../../components/EmptyState/tableOverlay";
import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import { useMemo, useState } from "react";
import * as XLSX from "xlsx";

import { Pill } from "../../components/Pill";
import { AdminLayout } from "../../components/AdminLayout";
import {
  Card,
  ExportButton,
  Row,
  Title,
  sponsorTheme,
} from "../../components/AdminLayout/styles";
import type { PaymentDto } from "../../types/payment";
import { useGetAllPaymentsQuery } from "../../services/payment";

export function Payments() {
  const { data: payments } = useGetAllPaymentsQuery();
  const [search, setSearch] = useState("");
  const colDefs: ColDef<PaymentDto>[] = useMemo(() => {
    return [
      { field: "sponsor.firstName", flex: 1 , headerName: "firstName"},
      { field: "sponsor.lastName", flex: 1 , headerName: "lastName"},
      { field: "sponsor.emailAddress", flex: 1, minWidth: 220, headerName: "email" },
      { field: "event.totalAmount", flex: 1, headerName: "totalAmount" },

      { field: "currency", flex: 1 },
      {
        field: "status",
        flex: 1,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          height: "100%",
        },
        cellRenderer: ({
          value,
        }: {
          value: "Success" | "Pending" | "Failed";
        }) => <Pill variant={value} label={value} />,
      },
      { field: "date", flex: 1 },
    ];
  }, []);

  const handleExport = () => {
    const exportData = payments?.map((payment) => ({
      Name: payment.sponsor?.firstName + " " + payment.sponsor?.lastName,
      Email: payment.sponsor?.emailAddress,
      TotalAmount: payment.event?.totalAmount,
      RaisedAmount: payment.event?.raisedAmount,
      Currency: payment.currency,
      Status: payment.status,
      Date: payment.date,
    }));

    if (exportData) {
      const worksheet = XLSX.utils.json_to_sheet(exportData);

      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");

      XLSX.writeFile(workbook, "payments.xlsx");
    }
  };

  return (
    <AdminLayout
      search={search}
      searchLabel="Search payments"
      onSearchChange={setSearch}
    >
      <Row>
        <Title>Payments</Title>
        <ExportButton onClick={handleExport}>↓ Export all</ExportButton>
      </Row>
      <Card>
        <AgGridReact
          theme={sponsorTheme}
          quickFilterText={search}
          overlayComponentSelector={tableOverlay(
            "payments",
            "paymentsCard",
            () => setSearch(""),
          )}
          defaultColDef={{ minWidth: 145 }}
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={false}
          rowData={payments ?? []}
          columnDefs={colDefs}
          domLayout="autoHeight"
        />
      </Card>
    </AdminLayout>
  );
}
