
import React, { useEffect, useState } from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
import axios from 'axios';
import './Dashboard.css';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

function Dashboard() {
  const [sessionsData, setSessionsData] = useState(null);
  const [eventsData, setEventsData] = useState(null);
  const [deviceStats, setDeviceStats] = useState(null);
  const [employeeSessions, setEmployeeSessions] = useState(null);
  const [salesData, setSalesData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8000/api/sessions_by_channel/')
      .then(res => setSessionsData(res.data));
    axios.get('http://localhost:8000/api/events/')
      .then(res => setEventsData(res.data));
    axios.get('http://localhost:8000/api/device_stats/')
      .then(res => setDeviceStats(res.data));
    axios.get('http://localhost:8000/api/sessions_by_employee/')
      .then(res => setEmployeeSessions(res.data));
    axios.get('http://localhost:8000/api/sales_analytics/')
      .then(res => setSalesData(res.data));
  }, []);

  if (!sessionsData || !eventsData || !deviceStats || !employeeSessions || !salesData) {
    return <div className="dashboard">Loading...</div>;
  }

  const doughnutData = {
    labels: sessionsData.channels.map(ch => ch.name),
    datasets: [
      {
        data: sessionsData.channels.map(ch => ch.count),
        backgroundColor: ['#3b82f6', '#10b981', '#f97316', '#f43f5e', '#8b5cf6'],
        cutout: '70%'
      }
    ]
  };

  const eventsLineData = {
    labels: eventsData.labels,
    datasets: eventsData.datasets.map(dataset => ({
      label: dataset.label,
      data: dataset.data,
      borderColor: dataset.color,
      backgroundColor: dataset.color,
      fill: false
    }))
  };

  const employeeLabels = employeeSessions.data.map(item => item.employee);
  const employeeCounts = employeeSessions.data.map(item => item.sessions);

  const employeeBarData = {
    labels: employeeLabels,
    datasets: [
      {
        label: 'Sessions',
        data: employeeCounts,
        backgroundColor: '#6366f1'
      }
    ]
  };

  // Helper to format currency values. JavaScript does not support the
  // Python-style string formatting used in the template code (e.g.
  // "{:,.2f}".format()), so this helper converts a value to a number and
  // formats it with comma separators and two decimal places using
  // toLocaleString. If the input cannot be converted to a number, the
  // original value is returned unchanged.
  const formatMoney = (value) => {
    const num = Number(value);
    if (Number.isNaN(num)) {
      return value;
    }
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const salesLineData = {
    labels: salesData.labels,
    datasets: salesData.datasets.map(ds => ({
      label: ds.label,
      data: ds.data,
      borderColor: ds.color,
      backgroundColor: ds.color,
      fill: false
    }))
  };

  return (
    <div className="dashboard">
      <div className="page-header">
        <h2>Kenneth Osborne</h2>
        <p>Your last login: 21h ago from New Zealand.</p>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Sessions By Channel</h3>
          <div className="chart-wrapper">
            <Doughnut data={doughnutData} />
          </div>
          <ul className="legend">
            {sessionsData.channels.map((ch, idx) => (
              // Use a combination of name and index to ensure keys are unique.  If
              // two channels have the same name (e.g., "Firewalls (3)"), using
              // only the name as the key will cause React to log a warning about
              // duplicate keys.  Including the index makes each key distinct.
              <li key={`${ch.name}-${idx}`}>{ch.name} ({ch.count}) {ch.percentage}%</li>
            ))}
          </ul>
        </div>
        <div className="stat-card">
          <h3>Events</h3>
          <div className="chart-wrapper">
            <Line data={eventsLineData} />
          </div>
        </div>
        <div className="stat-card">
          <h3>Device Stats</h3>
          <ul className="device-list">
            <li>Uptime: {deviceStats.uptime}</li>
            <li>First Seen: {deviceStats.first_seen}</li>
            <li>Collected Time: {deviceStats.collected_time}</li>
            <li>Memory space: {deviceStats.memory_space}</li>
          </ul>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Sessions By Employee</h3>
          <table className="employee-table">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>This Month</th>
              </tr>
            </thead>
            <tbody>
              {employeeSessions.data.map(item => (
                <tr key={item.employee}>
                  <td>{item.employee}</td>
                  <td>{item.sessions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="stat-card">
          <h3>Sales Analytics</h3>
          <div className="chart-wrapper">
            <Line data={salesLineData} />
          </div>
        </div>
        <div className="stat-card">
          <h3>Card Title</h3>
          {/* Use formatMoney to format the total_earning value.  The previous
              implementation attempted to use Python string formatting in
              JavaScript ("{:,.2f}".format()), which caused a runtime
              TypeError because JavaScript strings do not have a .format
              method. */}
          <p>Total Earning: ${formatMoney(salesData.total_earning)}</p>
          <p>{salesData.increase}% Since Last Month</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
