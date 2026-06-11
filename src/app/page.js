import Image from "next/image";
import Navbar from "./components/Navbar/page";
import styles from "./page.module.css"
import Footer from "./components/Footer/page";

export default function Home() {
  return (
    <>

      <main className={styles.mainPage}>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h3>☕ Best Coffee in Town</h3>

            <h1>
              Freshly Brewed <br />
              Coffee Everyday
            </h1>

            <p>
              Experience the perfect blend of aroma and taste.
              Crafted from premium beans sourced from around the world.
            </p>

            <div className={styles.heroButtons}>
              <button className={styles.exploreBtn}>
                Explore Menu
              </button>

              <button className={styles.learnBtn}>
                Learn More
              </button>
            </div>
          </div>

          <div className={styles.heroImage}></div>
        </section>

        {/* Popular Section */}
        <section className={styles.specialSection}>
          <h3>Our Special Picks</h3>
          <h1>Popular Choices</h1>

          <div className={styles.productGrid}>
            <div className={styles.productCard}>
              <img
                src="https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&q=60&w=800"
                alt="Latte"
              />
              <h2>Classic Latte</h2>
              <p>Rich espresso with silky steamed milk.</p>
              <span>$5.99</span>
            </div>

            <div className={styles.productCard}>
              <img
                src="https://images.unsplash.com/photo-1599398054066-846f28917f38?auto=format&fit=crop&q=80&w=1887"
                alt="Cappuccino"
              />
              <h2>Cappuccino</h2>
              <p>Perfect balance of coffee and foam.</p>
              <span>$6.49</span>
            </div>

            <div className={styles.productCard}>
              <img
                src="https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?auto=format&fit=crop&q=80&w=1887"
                alt="Mocha"
              />
              <h2>Chocolate Mocha</h2>
              <p>Premium coffee with rich chocolate flavor.</p>
              <span>$7.49</span>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}