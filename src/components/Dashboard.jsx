import React, { useState, useMemo, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import './Dashboard.css';
import rawData from '../constants/assessment_data.json';

const Dashboard = () => {
  const [rowData, setRowData] = useState([]);
  const [kpis, setKpis] = useState({ totalEmployees: 0, avgSalary: 0, avgPerformance: 0 });

  useEffect(() => {
    try {
      const data = rawData;
      console.log("data", data);
      setRowData(data.employees);

      // Calculate KPIs
      const total = data.employees.length;
      const salarySum = data.employees.reduce((acc, emp) => acc + emp.salary, 0);
      const perfSum = data.employees.reduce((acc, emp) => acc + emp.performanceRating, 0);

      setKpis({
        totalEmployees: total,
        avgSalary: total > 0 ? (salarySum / total) : 0,
        avgPerformance: total > 0 ? (perfSum / total) : 0,
      });
    } catch (e) {
      console.error("Failed to parse assessment data", e);
    }
  }, []);

  const [columnDefs] = useState([
    { field: 'id', headerName: 'ID', width: 90, sortable: true, filter: true },
    { field: 'firstName', headerName: 'First Name', sortable: true, filter: true, flex: 1 },
    { field: 'lastName', headerName: 'Last Name', sortable: true, filter: true, flex: 1 },
    { field: 'department', headerName: 'Department', sortable: true, filter: true, flex: 1 },
    { field: 'position', headerName: 'Position', sortable: true, filter: true, flex: 1 },
    {
      field: 'salary',
      headerName: 'Salary',
      sortable: true,
      filter: 'agNumberColumnFilter',
      valueFormatter: (params) => {
        return params.value != null ? `$${params.value.toLocaleString()}` : '';
      },
      flex: 1
    },
    {
      field: 'performanceRating',
      headerName: 'Rating',
      sortable: true,
      filter: 'agNumberColumnFilter',
      cellRenderer: (params) => {
        const rating = params.value;
        if (!rating) return '';
        const color = rating >= 4.5 ? 'var(--success)' : rating >= 4.0 ? 'var(--info)' : 'var(--warning)';
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '100%' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: color }}></div>
            {rating}
          </div>
        );
      },
      width: 120
    },
    { field: 'location', headerName: 'Location', sortable: true, filter: true, flex: 1 },
    {
      field: 'isActive',
      headerName: 'Status',
      sortable: true,
      cellRenderer: (params) => {
        return (
          <span className={`status-badge ${params.value ? 'active' : 'inactive'}`}>
            {params.value ? 'Active' : 'Inactive'}
          </span>
        );
      },
      width: 120
    }
  ]);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    minWidth: 130,
    filterParams: {
      buttons: ['reset', 'apply'],
    },
  }), []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="title-section">
            <div className="logo-placeholder">
              <div className="logo-shape"></div>
            </div>
            <h1>Employee Overview</h1>
          </div>
          <div className="user-profile">
            <span>Admin Portal</span>
            <div className="avatar">A</div>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="kpi-section">
          <div className="kpi-card">
            <div className="kpi-icon total">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
              </svg>
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Total Employees</span>
              <span className="kpi-value">{kpis.totalEmployees}</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon salary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Average Salary</span>
              <span className="kpi-value">${Math.round(kpis.avgSalary).toLocaleString()}</span>
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-icon performance">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <div className="kpi-info">
              <span className="kpi-label">Avg Performance</span>
              <span className="kpi-value">{kpis.avgPerformance.toFixed(1)} / 5.0</span>
            </div>
          </div>
        </section>

        <section className="grid-section">
          <div className="grid-header">
            <h2>Directory</h2>
          </div>
          <div className="ag-theme-quartz-dark grid-wrapper">
            <AgGridReact
              theme="legacy"
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowSelection="multiple"
              pagination={true}
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 15, 20, 50]}
              animateRows={true}
              domLayout="normal"
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
