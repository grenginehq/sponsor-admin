import { tableOverlay } from "../../components/EmptyState/tableOverlay";
import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import { useMemo, useState } from "react";
import * as XLSX from "xlsx";

import { AdminLayout } from "../../components/AdminLayout";
import {
  Card,
  ExportButton,
  Row,
  Title,
  sponsorTheme,
} from "../../components/AdminLayout/styles";
import type { SponsorDto } from "../../types/sponsor";
import { useGetAllSponsorsQuery } from "../../services/sponsor";

export function Users() {
  const { data: users } = useGetAllSponsorsQuery();

  const [search, setSearch] = useState("");
  const colDefs: ColDef<SponsorDto>[] = useMemo(() => {
    return [
      { field: "firstName", flex: 1 },
      { field: "lastName", flex: 1 },
      { field: "emailAddress", flex: 1, minWidth: 220 },
      { field: "mobileNumber", flex: 1 },
    ];
  }, []);

  const handleExport = () => {
    const exportData = users?.map((user) => ({
      FirstName: user.firstName,
      LastName: user.lastName,
      Email: user.emailAddress,
      MobileNumber: user.mobileNumber,
    }));

    if (exportData) {
      const worksheet = XLSX.utils.json_to_sheet(exportData);

      const workbook = XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

      XLSX.writeFile(workbook, "users.xlsx");
    }
  };

  return (
    <AdminLayout
      search={search}
      searchLabel="Search users"
      onSearchChange={setSearch}
    >
      <Row>
        <Title>Users</Title>
        <ExportButton onClick={handleExport}>↓ Export all</ExportButton>
      </Row>
      <Card>
        <AgGridReact
          theme={sponsorTheme}
          quickFilterText={search}
          overlayComponentSelector={tableOverlay("users", "usersCard", () =>
            setSearch(""),
          )}
          defaultColDef={{ minWidth: 145 }}
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={false}
          rowData={users ?? []}
          columnDefs={colDefs}
          domLayout="autoHeight"
        />
      </Card>
    </AdminLayout>
  );
}
