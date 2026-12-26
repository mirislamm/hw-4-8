import styles from './ProductCard.module.css';

export function ProductCard({ title, price, image }) {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.image} />
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <div>
          <p className={styles.price}>{price.toLocaleString('ru-RU')} сом</p>
          <button 
            className={styles.button} 
            onClick={() => alert(`Товар "${title}" добавлен в корзину!`)}
          >
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
}
