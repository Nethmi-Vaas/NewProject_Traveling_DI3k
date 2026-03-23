import styles from './Pricing.module.css';

export default function PricingPage() {
  const promotions = [
    { id: 1, title: 'Summer Special', discount: '20% OFF', validUntil: '2026-06-30', status: 'Active' },
    { id: 2, name: 'Early Bird Winter', discount: '$200 OFF', validUntil: '2026-10-31', status: 'Scheduled' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>Pricing & Offers</h1>
          <p>Manage discounts, promo codes, and seasonal offers.</p>
        </div>
        <button className={styles.addBtn}>+ Create Offer</button>
      </div>

      <div className={styles.card}>
        <h2>Currently Active Promotions</h2>
        <div className={styles.promoList}>
          {promotions.map(promo => (
            <div key={promo.id} className={styles.promoItem}>
              <div className={styles.promoDetails}>
                <h3>{promo.title || promo.name}</h3>
                <span className={styles.discountTag}>{promo.discount}</span>
              </div>
              <div className={styles.promoMeta}>
                <span className={styles.textMuted}>Valid until: {promo.validUntil}</span>
                <span className={`${styles.status} ${styles[promo.status.toLowerCase()]}`}>{promo.status}</span>
              </div>
              <div className={styles.actions}>
                <button className={styles.editBtn}>Edit</button>
                <button className={styles.deleteBtn}>Deactivate</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.card}>
        <h2>Global Pricing Rules</h2>
        <form className={styles.rulesForm}>
          <div className={styles.formGroup}>
            <label>Default Tax Rate (%)</label>
            <input type="number" defaultValue={10} />
          </div>
          <div className={styles.formGroup}>
            <label>Deposit Requirement (%)</label>
            <input type="number" defaultValue={25} />
          </div>
          <button type="button" className={styles.saveBtn}>Save Settings</button>
        </form>
      </div>
    </div>
  );
}
