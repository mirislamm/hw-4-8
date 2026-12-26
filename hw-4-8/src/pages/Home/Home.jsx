import { Link } from 'react-router';
import styles from './Home.module.css';

export function Home() {
  return (
    <div>
      <section className={styles.banner}>
        <h1 className={styles.title}>Добро пожаловать в MIRISLAM&gt;ONLINE&gt;MAGAZIN!</h1>
        <p className={styles.subtitle}>
          Современная электроника, гаджеты и аксессуары для работы и отдыха по выгодным ценам.
        </p>
        <Link to="/products" className={styles.ctaButton}>
          Перейти в каталог
        </Link>
      </section>

      <section className={styles.features}>
        <div className={styles.featureBox}>
          <h3>Быстрая доставка</h3>
          <p>Доставляем заказы по городу в день оформления.</p>
        </div>
        <div className={styles.featureBox}>
          <h3>Гарантия качества</h3>
          <p>Официальная гарантия 12 месяцев на всю технику.</p>
        </div>
        <div className={styles.featureBox}>
          <h3>Поддержка 24/7</h3>
          <p>Всегда поможем с выбором и настройкой устройств.</p>
        </div>
      </section>
    </div>
  );
}
