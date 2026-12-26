import styles from './About.module.css';

export function About() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>О нашем магазине</h1>
      <p className={styles.text}>
        <strong>MIRISLAM&gt;ONLINE&gt;MAGAZIN</strong> — это интернет-магазин современной электроники, основанный в 2022 году. Наша главная цель — сделать качественные и технологичные гаджеты доступными каждому.
      </p>
      <p className={styles.text}>
        Мы работаем напрямую с проверенными поставщиками, поэтому гарантируем оригинальность каждого товара в нашем каталоге. Более 10 000 довольных клиентов уже выбрали нас.
      </p>
    </div>
  );
}
