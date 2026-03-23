import Link from 'next/link';
import styles from './Login.module.css';

export default function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        <div className={styles.loginHeader}>
          <h1>Travel Admin</h1>
          <p>Please sign in to access the portal</p>
        </div>
        <form className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="admin@example.com" />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" />
          </div>
          <div className={styles.options}>
            <label className={styles.remember}>
              <input type="checkbox" /> Remember me
            </label>
            <Link href="#" className={styles.forgotPassword}>Forgot password?</Link>
          </div>
          <Link href="/admin/dashboard" className={styles.loginButton}>Sign In</Link>
        </form>
      </div>
    </div>
  );
}
