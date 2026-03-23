import Link from 'next/link';
import styles from './AdminLayout.module.css';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.adminContainer}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>Travel Admin</div>
        <nav className={styles.nav}>
          <Link href="/admin/dashboard" className={styles.navLink}>Dashboard</Link>
          <Link href="/admin/packages" className={styles.navLink}>Packages</Link>
          <Link href="/admin/bookings" className={styles.navLink}>Bookings & Inquiries</Link>
          <Link href="/admin/customers" className={styles.navLink}>Customers</Link>
          <Link href="/admin/content" className={styles.navLink}>Content</Link>
          <Link href="/admin/services" className={styles.navLink}>Transport & Services</Link>
          <Link href="/admin/pricing" className={styles.navLink}>Pricing & Offers</Link>
          <Link href="/admin/reports" className={styles.navLink}>Reports</Link>
          <Link href="/admin/settings" className={styles.navLink}>Settings</Link>
        </nav>
      </aside>
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <h2>Admin Portal</h2>
          </div>
          <div className={styles.headerRight}>
            <Link href="/admin/notifications" className={styles.iconButton}>🔔</Link>
            <div className={styles.userProfile}>Admin User</div>
            <Link href="/admin/login" className={styles.logoutBtn}>Logout</Link>
          </div>
        </header>
        <div className={styles.pageContent}>
          {children}
        </div>
      </main>
    </div>
  );
}
