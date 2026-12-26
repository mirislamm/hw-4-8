import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} MIRISLAM&gt;ONLINE&gt;MAGAZIN. Все права защищены.</p>
    </footer>
  );
}
