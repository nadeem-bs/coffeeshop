import { coffeeMenu } from "../coffeeData.js";
import styles from "./page.module.css"

export default async function CoffeeDetails({ params }) {
  const { id } = await params;


  const coffee = coffeeMenu.find(
    (item) => item.id === Number(id)
  );

  if (!coffee) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <>
    <div className={styles.productPage}>
  <img
    src={coffee.image}
    alt={coffee.name}
    className={styles.productImage}
  />

  <div className={styles.details}>
    <h1>{coffee.name}</h1>
    <h3>{coffee.category}</h3>
    <h2>₹{coffee.price}</h2>
    <p>{coffee.details}</p>
    <h3>{coffee.offer}</h3>
    <button>Add To Cart</button>
  </div>
</div>
    </>
  );
}