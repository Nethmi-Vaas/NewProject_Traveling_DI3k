import styles from './Services.module.css';

export default function ServicesPage() {
  const transports = [
    { id: 1, type: 'Luxury Van', capacity: '7 Seats', status: 'Available' },
    { id: 2, type: 'Tour Bus', capacity: '40 Seats', status: 'In Use' },
    { id: 3, type: 'Standard Car', capacity: '4 Seats', status: 'Available' },
  ];

  const accommodations = [
    { id: 1, name: 'Ocean View Resort', location: 'Bali', type: '5-Star Hotel' },
    { id: 2, name: 'Alpine Lodge', location: 'Switzerland', type: 'Cabin' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Transport & Services</h1>
        <p>Manage fleet and accommodation partners.</p>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Transport Options</h2>
          <button className={styles.addBtn}>+ Add Vehicle</button>
        </div>
        <div className={styles.grid}>
          {transports.map(t => (
            <div key={t.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>{t.type}</h3>
                <span className={`${styles.badge} ${t.status === 'Available' ? styles.available : styles.inUse}`}>{t.status}</span>
              </div>
              <p className={styles.textMuted}>Capacity: {t.capacity}</p>
              <div className={styles.actions}>
                <button className={styles.editBtn}>Edit</button>
                <button className={styles.deleteBtn}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Accommodation Partners</h2>
          <button className={styles.addBtn}>+ Add Hotel</button>
        </div>
        <div className={styles.grid}>
          {accommodations.map(a => (
            <div key={a.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <h3>{a.name}</h3>
                <span className={styles.badge}>{a.type}</span>
              </div>
              <p className={styles.textMuted}>Location: {a.location}</p>
              <div className={styles.actions}>
                <button className={styles.editBtn}>Edit</button>
                <button className={styles.deleteBtn}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
