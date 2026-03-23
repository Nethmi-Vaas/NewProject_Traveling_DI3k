import styles from './Dashboard.module.css';

export default function DashboardPage() {
  const stats = [
    { label: 'Total Packages', value: 24, icon: '📦' },
    { label: 'Total Bookings', value: 156, icon: '📅' },
    { label: 'Pending Inquiries', value: 12, icon: '❓' },
    { label: 'Total Customers', value: 843, icon: '👥' },
  ];

  const recentActivity = [
    { id: 1, text: 'New booking for "Bali Adventure"', time: '2 hours ago', type: 'booking' },
    { id: 2, text: 'Inquiry received from John Doe', time: '5 hours ago', type: 'inquiry' },
    { id: 3, text: 'Payment confirmed for Order #4023', time: '1 day ago', type: 'payment' },
    { id: 4, text: 'New package "Swiss Alps" created', time: '2 days ago', type: 'package' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((stat, i) => (
          <div key={i} className={styles.statCard}>
            <div className={styles.statIcon}>{stat.icon}</div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.sections}>
        <div className={styles.activitySection}>
          <h2>Recent Activity</h2>
          <ul className={styles.activityList}>
            {recentActivity.map((activity) => (
              <li key={activity.id} className={styles.activityItem}>
                <div className={`${styles.activityDot} ${styles[activity.type]}`}></div>
                <div className={styles.activityContent}>
                  <p className={styles.activityText}>{activity.text}</p>
                  <span className={styles.activityTime}>{activity.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
