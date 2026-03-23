import styles from './Reports.module.css';

export default function ReportsPage() {
  const topPackages = [
    { name: 'Bali Adventure', bookings: 45, revenue: '$54,000' },
    { name: 'Swiss Alps', bookings: 32, revenue: '$80,000' },
    { name: 'Maldives Paradise', bookings: 28, revenue: '$98,000' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Reports & Analytics</h1>
          <p>Track your business performance and statistics.</p>
        </div>
        <select className={styles.periodSelect}>
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Total Revenue</h3>
          <p className={styles.statValue}>$232,000</p>
          <span className={styles.success}>+12.5% vs last period</span>
        </div>
        <div className={styles.statCard}>
          <h3>New Bookings</h3>
          <p className={styles.statValue}>105</p>
          <span className={styles.success}>+5.2% vs last period</span>
        </div>
        <div className={styles.statCard}>
          <h3>Conversion Rate</h3>
          <p className={styles.statValue}>8.4%</p>
          <span className={styles.danger}>-1.1% vs last period</span>
        </div>
      </div>

      <div className={styles.chartsRow}>
        <div className={`${styles.card} ${styles.chartCard}`}>
          <h2>Bookings Overview</h2>
          <div className={styles.placeholderChart}>
            {/* Placeholder for actual chart component */}
            <div className={styles.bar} style={{ height: '40%' }}></div>
            <div className={styles.bar} style={{ height: '70%' }}></div>
            <div className={styles.bar} style={{ height: '50%' }}></div>
            <div className={styles.bar} style={{ height: '90%' }}></div>
            <div className={styles.bar} style={{ height: '60%' }}></div>
            <div className={styles.bar} style={{ height: '85%' }}></div>
            <div className={styles.bar} style={{ height: '75%' }}></div>
          </div>
          <div className={styles.xAxis}>
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        <div className={`${styles.card} ${styles.listCard}`}>
          <h2>Popular Packages</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Package</th>
                <th>Bookings</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topPackages.map((pkg, i) => (
                <tr key={i}>
                  <td className={styles.bold}>{pkg.name}</td>
                  <td>{pkg.bookings}</td>
                  <td className={styles.bold}>{pkg.revenue}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className={styles.viewAllBtn}>View All Packages Data</button>
        </div>
      </div>
    </div>
  );
}
