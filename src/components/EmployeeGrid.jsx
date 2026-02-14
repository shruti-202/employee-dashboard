import React, { useMemo, useState } from "react";
import "./EmployeeGrid.css";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { employees } from "../data/employee";

ModuleRegistry.registerModules([AllCommunityModule]);

const DashboardCard = ({ title, value, gradient }) => (
  <div className="dashboard-card" style={{ background: gradient }}>
    <p className="card-title">{title}</p>
    <h2 className="card-value">{value}</h2>
  </div>
);

const EmployeeGrid = () => {
  const [quickFilter, setQuickFilter] = useState("");

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.isActive).length;
  const avgSalary = (
    employees.reduce((sum, e) => sum + e.salary, 0) / totalEmployees
  ).toFixed(0);

  const columnDefs = useMemo(
    () => [
      { headerName: "ID", field: "id", width: 90 },
      {
        headerName: "Full Name",
        valueGetter: (params) =>
          `${params.data.firstName} ${params.data.lastName}`,
        flex: 1,
      },
      { headerName: "Department", field: "department" },
      { headerName: "Position", field: "position", flex: 1 },
      {
        headerName: "Salary ($)",
        field: "salary",
        filter: "agNumberColumnFilter",
        valueFormatter: (params) => `$${params.value.toLocaleString()}`,
      },
      {
        headerName: "Performance",
        field: "performanceRating",
        cellStyle: (params) => ({
          color:
            params.value >= 4.5
              ? "#16a34a"
              : params.value >= 4
                ? "#f59e0b"
                : "#dc2626",
          fontWeight: "bold",
        }),
      },
      {
        headerName: "Status",
        field: "isActive",
        cellRenderer: (params) => (
          <span className={params.value ? "status-active" : "status-inactive"}>
            {params.value ? "Active" : "Inactive"}
          </span>
        ),
      },
    ],
    [],
  );

  return (
    <div className="page-wrapper">
      <div className="main-container">
        <h1 className="dashboard-title">Employee Analytics Dashboard</h1>

        <div className="cards-wrapper">
          <DashboardCard
            title="Total Employees"
            value={totalEmployees}
            gradient="linear-gradient(135deg, #6366f1, #8b5cf6)"
          />
          <DashboardCard
            title="Active Employees"
            value={activeEmployees}
            gradient="linear-gradient(135deg, #16a34a, #22c55e)"
          />
          <DashboardCard
            title="Avg Salary"
            value={`$${avgSalary}`}
            gradient="linear-gradient(135deg, #f59e0b, #f97316)"
          />
        </div>

        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search employees..."
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="ag-theme-quartz grid-wrapper">
          <AgGridReact
            rowData={employees}
            columnDefs={columnDefs}
            pagination={true}
            paginationPageSize={employees.length}
            quickFilterText={quickFilter}
            defaultColDef={{
              sortable: true,
              filter: true,
              resizable: true,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default EmployeeGrid;
