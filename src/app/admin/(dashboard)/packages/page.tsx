import Link from 'next/link';
import styles from './Packages.module.css';

export default function PackagesPage() {
  const packages = [
    { id: 1, name: 'Bali Adventure', destination: 'Indonesia', price: '$1200', duration: '5 Days / 4 Nights', status: 'Active' },
    { id: 2, name: 'Swiss Alps', destination: 'Switzerland', price: '$2500', duration: '7 Days / 6 Nights', status: 'Active' },
    { id: 3, name: 'Maldives Paradise', destination: 'Maldives', price: '$3500', duration: '6 Days / 5 Nights', status: 'Draft' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Travel Packages</h1>
          <p>Manage all your travel packages here.</p>
        </div>
        <Link href="/admin/packages/create" className={styles.primaryButton}>
          + Add New Package
        </Link>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Package Name</th>
              <th>Destination</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {packages.map(pkg => (
              <tr key={pkg.id}>
                <td className={styles.bold}>{pkg.name}</td>
                <td>{pkg.destination}</td>
                <td>{pkg.duration}</td>
                <td className={styles.bold}>{pkg.price}</td>
                <td>
                  <span className={`${styles.badge} ${pkg.status.toLowerCase() === 'active' ? styles.active : styles.draft}`}>
                    {pkg.status}
                  </span>
                </td>
                <td className={styles.actions}>
                  <Link href={`/admin/packages/${pkg.id}/edit`} className={styles.editBtn}>Edit</Link>
                  <button className={styles.deleteBtn}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
