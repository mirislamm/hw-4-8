import styles from './Contacts.module.css';

export function Contacts() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Контактные данные</h1>
      <ul className={styles.list}>
        <li><strong>Адрес:</strong> г. Ош, ул. Курманжан Датка, 120</li>
        <li><strong>Телефон:</strong> +996 (555) 12-34-56</li>
        <li><strong>Email:</strong> info@techstore.kg</li>
        <li><strong>Режим работы:</strong> Пн–Вс с 09:00 до 21:00</li>
      </ul>
    </div>
  );
}
