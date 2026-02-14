import React, { useMemo, useState } from "react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { employees } from "../data/employee";

const EmployeeGrid = () => {
  const [quickFilter, setQuickFilter] = useState("");

  const columnDefs = useMemo(() => [
    { headerName: "ID", field: "id", width: 90 },

    {
      headerName: "Full Name",
      valueGetter: (params) =>
        `${params.data.firstName} ${params.data.lastName}`,
      flex: 1
    },

    { headerName: "Department", field: "department" },
    { headerName: "Position", field: "position", flex: 1 },

    {
      headerName: "Salary ($)",
      field: "salary",
      filter: "agNumberColumnFilter",
      valueFormatter: (params) =>
        `$${params.value.toLocaleString()}`
    },

    {
      headerName: "Performance",
      field: "performanceRating",
      cellStyle: (params) => ({
        color:
          params.value >= 4.5
            ? "green"
            : params.value >= 4
            ? "orange"
            : "red",
        fontWeight: "bold"
      })
    },

    {
      headerName: "Status",
      field: "isActive",
      cellRenderer: (params) => (
        <span
          style={{
            padding: "4px 8px",
            borderRadius: "12px",
            backgroundColor: params.value ? "#d4edda" : "#f8d7da",
            color: params.value ? "#155724" : "#721c24"
          }}
        >
          {params.value ? "Active" : "Inactive"}
        </span>
      )
    }
  ], []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Employee Dashboard</h2>

      <input
        type="text"
        placeholder="Search employees..."
        value={quickFilter}
        onChange={(e) => setQuickFilter(e.target.value)}
        style={{
          padding: "8px",
          margin: "15px 0",
          width: "300px",
          borderRadius: "6px",
          border: "1px solid #ccc"
        }}
      />

      <div
        className="ag-theme-alpine"
        style={{ height: 600, width: "100%" }}
      >
        <AgGridReact
          rowData={employees}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={5}
          quickFilterText={quickFilter}
          defaultColDef={{
            sortable: true,
            filter: true,
            resizable: true
          }}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
