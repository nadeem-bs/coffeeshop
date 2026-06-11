import {coffeeMenu} from "./coffeeData";
import styles from "./page.module.css";
import Link from "next/link";

export default function Menu() {
  return (
    <div className={styles.menuContainer}>
      {coffeeMenu.map((coffee) => (
        <Link
    key={coffee.id}
    href={`/menu/${coffee.id}`}
    className={styles.card}
  >
        <div key={coffee.id} className={styles.card}>
          <img src={coffee.image} alt={coffee.name} />

          <div onClick className={styles.cardContent}>
            <h2>{coffee.name}</h2>
            <p>{coffee.category}</p>
            <p>{coffee.details}</p>
            <h3>₹{coffee.price}</h3>
            <span>{coffee.offer}</span>
          </div>
        </div>
        </Link>
      ))}
    </div>
  );
}