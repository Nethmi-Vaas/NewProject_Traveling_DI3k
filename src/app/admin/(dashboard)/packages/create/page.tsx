import Link from 'next/link';
import styles from './CreatePackage.module.css';

export default function CreatePackagePage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Create New Package</h1>
          <Link href="/admin/packages" className={styles.backLink}>&larr; Back to Packages</Link>
        </div>
      </div>

      <form className={styles.formContainer}>
        <div className={styles.mainContent}>
          <div className={styles.card}>
            <h2>Basic Details</h2>
            <div className={styles.formGroup}>
              <label>Package Name</label>
              <input type="text" placeholder="e.g. Bali Beach Getaway" />
            </div>
            <div className={styles.formGroup}>
              <label>Destination</label>
              <input type="text" placeholder="e.g. Bali, Indonesia" />
            </div>
            <div className={styles.row}>
              <div className={styles.formGroup}>
                <label>Price ($)</label>
                <input type="number" placeholder="0.00" />
              </div>
              <div className={styles.formGroup}>
                <label>Duration (Days)</label>
                <input type="number" placeholder="5" />
              </div>
              <div className={styles.formGroup}>
                <label>Duration (Nights)</label>
                <input type="number" placeholder="4" />
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>Description</label>
              <textarea rows={5} placeholder="Describe the package..."></textarea>
            </div>
          </div>

          <div className={styles.card}>
            <h2>Included Services</h2>
            <div className={styles.checkboxGroup}>
              <label className={styles.checkboxLabel}><input type="checkbox" /> Air Ticket</label>
              <label className={styles.checkboxLabel}><input type="checkbox" /> Accommodation</label>
              <label className={styles.checkboxLabel}><input type="checkbox" /> Transport</label>
              <label className={styles.checkboxLabel}><input type="checkbox" /> Meals</label>
              <label className={styles.checkboxLabel}><input type="checkbox" /> Tour Guide</label>
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.card}>
            <h2>Publish</h2>
            <p className={styles.sidebarText}>Status: <strong>Draft</strong></p>
            <div className={styles.buttonGroup}>
              <button type="button" className={styles.draftBtn}>Save Draft</button>
              <button type="button" className={styles.publishBtn}>Publish</button>
            </div>
          </div>

          <div className={styles.card}>
            <h2>Images</h2>
            <div className={styles.imageUpload}>
              <div className={styles.uploadBox}>
                <span>+ Upload Image</span>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
