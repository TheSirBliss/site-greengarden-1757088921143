```javascript
import Head from 'next/head';
import Link from 'next/link';
import styles from '../styles/Contatti.module.css';

export default function Contatti() {
  return (
    <div className={styles.container}>
      <Head>
        <title>GreenGarden - Contatti</title>
        <meta name="description" content="Contatta GreenGarden" />
      </Head>

      <nav className={styles.navbar}>
        <Link href="/" className={styles.navlink}>Home</Link>
        <Link href="/services" className={styles.navlink}>Servizi</Link>
        <Link href="/testimonials" className={styles.navlink}>Testimonianze</Link>
        <Link href="/chi-sono" className={styles.navlink}>Chi Siamo</Link>
      </nav>

      <main className={styles.main}>
        <h1 className={styles.title}>Contatti</h1>
        <div className={styles.contactInfo}>
          <p><strong>Indirizzo:</strong> Via Roma 10, Milano</p>
          <p><strong>Telefono:</strong> +39 345 678 9012</p>
          <p><strong>Email:</strong> info@greengarden.it</p>
        </div>
      </main>

      <footer className={styles.footer}>
        <p>&copy; 2023 GreenGarden</p>
      </footer>
    </div>
  );
}