import db from '../../data/db.json';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import styles from './Products.module.css';

export function Products() {
  const { products } = db;

  return (
    <div>
      <h1 className={styles.heading}>Каталог товаров</h1>
      <div className={styles.grid}>
        {products.map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}
