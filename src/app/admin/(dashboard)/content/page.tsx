import styles from './Content.module.css';

export default function ContentPage() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Content Management</h1>
        <p>Manage your website text, images, and promotional banners.</p>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2>Main Banners</h2>
            <button className={styles.editBtn}>Edit</button>
          </div>
          <p className={styles.desc}>Manage homepage slider and promotional banners.</p>
          <div className={styles.bannerPreview}>
            <div className={styles.bannerImage}>Hero Image 1</div>
            <div className={styles.bannerImage}>Summer Promo Banner</div>
          </div>
          <button className={styles.actionBtn}>+ Add New Banner</button>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2>About Us Content</h2>
            <button className={styles.editBtn}>Edit</button>
          </div>
          <p className={styles.desc}>Update company story and team details.</p>
          <div className={styles.textPreview}>
            <strong>Headline:</strong> Discover the world with us
            <br/><br/>
            <strong>Body:</strong> We are a premier travel agency dedicated to providing unforgettable experiences...
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2>Contact Information</h2>
            <button className={styles.editBtn}>Edit</button>
          </div>
          <p className={styles.desc}>Update global contact details displayed on the site.</p>
          <div className={styles.contactList}>
            <div className={styles.contactItem}><strong>Email:</strong> info@travelagency.com</div>
            <div className={styles.contactItem}><strong>Phone:</strong> +1 (555) 123-4567</div>
            <div className={styles.contactItem}><strong>Address:</strong> 123 Travel Blvd, NY</div>
          </div>
        </div>
      </div>
    </div>
  );
}
