import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <span className={styles.navbar_brand}>Market App</span>
      <span className={styles.navbar_subtitle}>Panel de productos</span>
    </nav>
  )
}
