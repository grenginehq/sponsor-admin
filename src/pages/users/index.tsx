import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import { useMemo, useState } from "react";
import * as XLSX from "xlsx";

import { AdminLayout } from "../../components/AdminLayout";
import { Card, ExportButton, Row, Title, sponsorTheme } from "../../components/AdminLayout/styles";
import { users } from "../../constants";
import type { User } from "../../types/user";

export function Users() {
  const [search, setSearch] = useState("");
  const colDefs: ColDef<User>[] = useMemo(() => {
    return [
      { field: "name", flex: 1 },
      { field: "email", flex: 1, minWidth: 220 },
      {
        field: "countryCode",
        flex: 1,
      },
      { field: "mobileNumber", flex: 1 },
    ];
  }, []);

  const handleExport = () => {
    const exportData = users.map((user) => ({
      Name: user.name,
      Email: user.email,
      CountryCode: user.countryCode,
      MobileNumber: user.mobileNumber,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);

    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

    XLSX.writeFile(workbook, "users.xlsx");
  };

  return (
    <AdminLayout search={search} searchLabel="Search users" onSearchChange={setSearch}>
      <Row>
        <Title>Users</Title>
        <ExportButton onClick={handleExport}>↓ Export all</ExportButton>
      </Row>
      <Card>
        <AgGridReact
          theme={sponsorTheme}
          quickFilterText={search}
          defaultColDef={{ minWidth: 145 }}
          pagination
          paginationPageSize={10}
          paginationPageSizeSelector={false}
          rowData={users}
          columnDefs={colDefs}
          domLayout="autoHeight"
        />
      </Card>
    </AdminLayout>
  );
}
