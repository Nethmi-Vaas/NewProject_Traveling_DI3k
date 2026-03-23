import styles from './Notifications.module.css';

export default function NotificationsPage() {
  const notifications = [
    { id: 1, type: 'Booking', message: 'New booking for "Bali Adventure" by John Doe.', time: '10 minutes ago', isRead: false },
    { id: 2, type: 'Inquiry', message: 'New inquiry from Jane Smith regarding "Swiss Alps".', time: '1 hour ago', isRead: false },
    { id: 3, type: 'System', message: 'Server maintenance scheduled for midnight.', time: '1 day ago', isRead: true },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Activity Notifications</h1>
        <p>Stay updated with recent bookings and inquiries.</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.mainFeed}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Recent Alerts</h2>
              <button className={styles.textBtn}>Mark all as read</button>
            </div>
            <div className={styles.notificationList}>
              {notifications.map(n => (
                <div key={n.id} className={`${styles.notificationItem} ${!n.isRead ? styles.unread : ''}`}>
                  <div className={`${styles.icon} ${styles[n.type.toLowerCase()]}`}>
                    {n.type === 'Booking' ? '📅' : n.type === 'Inquiry' ? '❓' : '⚙️'}
                  </div>
                  <div className={styles.content}>
                    <p className={styles.message}>{n.message}</p>
                    <span className={styles.time}>{n.time}</span>
                  </div>
                  {!n.isRead && <div className={styles.dot}></div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.card}>
            <h2>Notification Settings</h2>
            <div className={styles.settingsList}>
              <label className={styles.toggle}>
                <div className={styles.toggleInfo}>
                  <strong>Email Notifications</strong>
                  <span>Receive emails for new bookings</span>
                </div>
                <input type="checkbox" defaultChecked />
              </label>
              
              <label className={styles.toggle}>
                <div className={styles.toggleInfo}>
                  <strong>Push Notifications</strong>
                  <span>Browser alerts for inquiries</span>
                </div>
                <input type="checkbox" defaultChecked />
              </label>
              
              <button className={styles.saveBtn}>Save Preferences</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
