import React from 'react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="dashboard-overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Total Exposure</span>
            <span className="stat-icon">ℹ</span>
          </div>
          <div className="stat-value">$3.74B</div>
          <div className="stat-change positive">
            <span>↑ +12.3%</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Settlement Cycle</span>
            <span className="stat-icon">ℹ</span>
          </div>
          <div className="stat-value">T+2</div>
          <div className="stat-change">
            <span className="muted">Ends in 14h 23m</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Compression Rate</span>
            <span className="stat-icon">ℹ</span>
          </div>
          <div className="stat-value">68.4%</div>
          <div className="stat-change positive">
            <span>↑ +5.2%</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <span className="stat-label">Active Alerts</span>
            <span className="stat-icon">⚠</span>
          </div>
          <div className="stat-value">3</div>
          <div className="stat-change">
            <span className="muted">2 Critical</span>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-container">
          <h3 className="chart-title">Real-Time Exposure (24h)</h3>
          <div className="chart-placeholder">
            <p>📈 Line Chart: Real-Time Exposure over 24 hours</p>
            <p className="chart-hint">Y-axis: $0M to $600M | X-axis: 00:00 to 23:59</p>
          </div>
        </div>

        <div className="chart-container">
          <h3 className="chart-title">Position Breakdown</h3>
          <div className="chart-placeholder pie">
            <div className="pie-chart-visual"></div>
          </div>
          <div className="legend">
            <div className="legend-item">
              <span className="legend-color bilateral"></span>
              <span className="legend-label">Bilateral</span>
              <span className="legend-value">45%</span>
            </div>
            <div className="legend-item">
              <span className="legend-color multilateral"></span>
              <span className="legend-label">Multilateral</span>
              <span className="legend-value">35%</span>
            </div>
            <div className="legend-item">
              <span className="legend-color pending-pos"></span>
              <span className="legend-label">Pending</span>
              <span className="legend-value">15%</span>
            </div>
            <div className="legend-item">
              <span className="legend-color failed"></span>
              <span className="legend-label">Failed</span>
              <span className="legend-value">5%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="chart-container full-width">
        <h3 className="chart-title">Settlement Volume by Currency (Today)</h3>
        <div className="chart-placeholder bar">
          <p>📊 Bar Chart: Settlement Volume by Currency</p>
          <p className="chart-hint">Currencies: USD, EUR, GBP, JPY, CHF</p>
        </div>
      </div>

      <div className="transactions-container">
        <h3 className="section-title">Recent Transactions</h3>
        <div className="table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Counterparty</th>
                <th className="text-right">Amount</th>
                <th>Currency</th>
                <th>Status</th>
                <th className="text-right">Time</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>TXN-2024-891234</td>
                <td>JPMorgan Chase</td>
                <td className="text-right">$145.00M</td>
                <td>USD</td>
                <td><span className="status-badge settled">settled</span></td>
                <td className="text-right">14:23:45</td>
              </tr>
              <tr>
                <td>TXN-2024-891235</td>
                <td>Deutsche Bank</td>
                <td className="text-right">$98.00M</td>
                <td>EUR</td>
                <td><span className="status-badge pending">pending</span></td>
                <td className="text-right">14:21:12</td>
              </tr>
              <tr>
                <td>TXN-2024-891236</td>
                <td>HSBC Holdings</td>
                <td className="text-right">$67.00M</td>
                <td>GBP</td>
                <td><span className="status-badge settled">settled</span></td>
                <td className="text-right">14:18:33</td>
              </tr>
              <tr>
                <td>TXN-2024-891237</td>
                <td>BNP Paribas</td>
                <td className="text-right">$52.00M</td>
                <td>EUR</td>
                <td><span className="status-badge settled">settled</span></td>
                <td className="text-right">14:15:07</td>
              </tr>
              <tr>
                <td>TXN-2024-891238</td>
                <td>Citigroup</td>
                <td className="text-right">$89.00M</td>
                <td>USD</td>
                <td><span className="status-badge compression">compression</span></td>
                <td className="text-right">14:12:54</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
