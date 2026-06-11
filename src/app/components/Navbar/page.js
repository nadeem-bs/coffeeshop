import Link from "next/link";
import styles from "./page.module.css"
import Career from "@/app/career/page";
import Contact from "@/app/contact/page";
export default function Navbar(){
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        ☕ Brew Bliss
      </div>

      <div className={styles.navLinks}>
        <Link href="/" className={styles.link}>Home</Link>
        <div className={styles.line}></div>        <Link href="/menu" className={styles.link}>Menu</Link>
        <Link href="/career" className={styles.link}>Career</Link>
        <Link href="/contact" className={styles.link}>Contact Us</Link>
      </div>

      <button className={styles.orderBtn}>
        Order Now
      </button>
    </nav>
  );
}