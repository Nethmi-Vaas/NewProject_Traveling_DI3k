import styles from './Bookings.module.css';

export default function BookingsPage() {
  const bookings = [
    { id: 101, date: '2026-03-24', name: 'John Doe', email: 'john@example.com', contact: '+123456789', package: 'Bali Adventure', status: 'New' },
    { id: 102, date: '2026-03-23', name: 'Jane Smith', email: 'jane@example.com', contact: '+987654321', package: 'Swiss Alps', status: 'Contacted' },
    { id: 103, date: '2026-03-22', name: 'Mike Johnson', email: 'mike@example.com', contact: '+112233445', package: 'Maldives Paradise', status: 'Confirmed' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Bookings & Inquiries</h1>
          <p>Manage customer inquiries and booking requests.</p>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Search by name, email or booking ID..." />
        </div>
        <div className={styles.filters}>
          <select className={styles.filterSelect}>
            <option>All Statuses</option>
            <option>New</option>
            <option>Contacted</option>
            <option>Confirmed</option>
          </select>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>
              <th>Contact Info</th>
              <th>Package</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map(booking => (
              <tr key={booking.id}>
                <td className={styles.textMuted}>{booking.date}</td>
                <td className={styles.bold}>{booking.name}</td>
                <td>
                  <div className={styles.contactInfo}>
                    <span>{booking.email}</span>
                    <span className={styles.textMuted}>{booking.contact}</span>
                  </div>
                </td>
                <td>{booking.package}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[booking.status.toLowerCase()]}`}>
                    {booking.status}
                  </span>
                </td>
                <td className={styles.actions}>
                  <select className={styles.statusActionSelect} defaultValue={booking.status}>
                    <option value="New">Mark New</option>
                    <option value="Contacted">Mark Contacted</option>
                    <option value="Confirmed">Mark Confirmed</option>
                  </select>
                  <button className={styles.viewBtn}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
