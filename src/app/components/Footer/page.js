import styles from "./page.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>

        <div className={styles.footerSection}>
          <h2>☕ Brew Bliss</h2>
          <p>
            Serving premium coffee crafted from the finest beans.
            Experience the perfect blend of aroma and taste.
          </p>
        </div>

        <div className={styles.footerSection}>
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3>Contact</h3>
          <p>📍 Mumbai, Maharashtra</p>
          <p>📞 +91 9773728792</p>
          <p>✉️ hello@brewbliss.com</p>
        </div>

        <div className={styles.footerSection}>
          <h3>Follow Us</h3>
          <div className={styles.socialIcons}>
            <span ><a href="https://www.facebook.com/">📘</a></span>
            <span><a href="https://www.instagram.com">📷</a></span>
            <span><a href="https://www.x.com">🐦</a></span>
            <span>▶️</span>
          </div>
        </div>

      </div>

      <div className={styles.bottomBar}>
        © 2026 Brew Bliss. All Rights Reserved.
      </div>
    </footer>
  );
}