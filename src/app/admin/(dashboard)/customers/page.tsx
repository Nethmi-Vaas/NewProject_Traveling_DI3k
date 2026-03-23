import styles from './Customers.module.css';

export default function CustomersPage() {
  const customers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+123456789', bookings: 2, status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+987654321', bookings: 1, status: 'Active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+112233445', bookings: 5, status: 'Premium' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Customer Management</h1>
          <p>View and manage your customer database.</p>
        </div>
        <button className={styles.addBtn}>+ Add Customer</button>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Contact Details</th>
              <th>Total Bookings</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id}>
                <td className={styles.bold}>
                  <div className={styles.customerProfile}>
                    <div className={styles.avatar}>{customer.name.charAt(0)}</div>
                    {customer.name}
                  </div>
                </td>
                <td>
                  <div className={styles.contactInfo}>
                    <span>{customer.email}</span>
                    <span className={styles.textMuted}>{customer.phone}</span>
                  </div>
                </td>
                <td>{customer.bookings} bookings</td>
                <td>
                  <span className={`${styles.badge} ${styles[customer.status.toLowerCase()]}`}>
                    {customer.status}
                  </span>
                </td>
                <td className={styles.actions}>
                  <button className={styles.contactBtn}>Contact</button>
                  <button className={styles.viewBtn}>History</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
