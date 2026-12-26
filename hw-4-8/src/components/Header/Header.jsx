import { Link } from 'react-router';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          MIRISLAM&gt;ONLINE&gt;MAGAZIN
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.link}>Главная</Link>
          <Link to="/products" className={styles.link}>Каталог</Link>
          <Link to="/about" className={styles.link}>О магазине</Link>
          <Link to="/contacts" className={styles.link}>Контакты</Link>
        </nav>
      </div>
    </header>
  );
}
