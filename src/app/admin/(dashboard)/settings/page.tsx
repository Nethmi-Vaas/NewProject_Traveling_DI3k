import styles from './Settings.module.css';

export default function SettingsPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Platform Settings</h1>
        <p>Manage your account and global website configurations.</p>
      </div>

      <div className={styles.sections}>
        <div className={styles.card}>
          <h2>Admin Profile</h2>
          <form className={styles.form}>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>First Name</label>
                <input type="text" defaultValue="Admin" />
              </div>
              <div className={styles.formGroup}>
                <label>Last Name</label>
                <input type="text" defaultValue="User" />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Email Address</label>
              <input type="email" defaultValue="admin@example.com" />
            </div>
            <div className={styles.formGroup}>
              <label>New Password</label>
              <input type="password" placeholder="Leave blank to keep current" />
            </div>
            <button type="button" className={styles.saveBtn}>Update Profile</button>
          </form>
        </div>

        <div className={styles.card}>
          <h2>Website Information</h2>
          <form className={styles.form}>
            <div className={styles.formGroup}>
              <label>Website Name</label>
              <input type="text" defaultValue="Travel Explorer" />
            </div>
            <div className={styles.formGroup}>
              <label>Logo Upload</label>
              <div className={styles.uploadBox}>
                <span>+ Upload New Logo</span>
              </div>
            </div>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Support Email</label>
                <input type="email" defaultValue="support@travelexplorer.com" />
              </div>
              <div className={styles.formGroup}>
                <label>Contact Phone</label>
                <input type="text" defaultValue="+1 (555) 123-4567" />
              </div>
            </div>
            <button type="button" className={styles.saveBtn}>Save Website Info</button>
          </form>
        </div>

        <div className={styles.card}>
          <h2>Social Media Links</h2>
          <form className={styles.form}>
            <div className={styles.formGroup}>
              <label>Facebook URL</label>
              <input type="url" placeholder="https://facebook.com/..." />
            </div>
            <div className={styles.formGroup}>
              <label>Instagram URL</label>
              <input type="url" placeholder="https://instagram.com/..." />
            </div>
            <div className={styles.formGroup}>
              <label>Twitter/X URL</label>
              <input type="url" placeholder="https://twitter.com/..." />
            </div>
            <button type="button" className={styles.saveBtn}>Update Links</button>
          </form>
        </div>
      </div>
    </div>
  );
}
