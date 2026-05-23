import styles from './ProductCard.module.css'

export default function ProductCard({ product, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.card_header}>
        <span className={styles.card_name}>{product.name}</span>
        <span className={product.active ? styles.badge_active : styles.badge_inactive + ' ' + styles.badge}>
          {product.active ? 'Activo' : 'Inactivo'}
        </span>
      </div>

      <p className={styles.card_category}>
        {product.category?.category || `Categoría #${product.categoryId}`}
      </p>

      <p className={styles.card_price}>S/ {product.price?.toFixed(2)}</p>

      <p className={styles.card_stock}>Stock: {product.stock} unidades</p>

      <div className={styles.card_footer}>
        <button
          className={styles.btn_delete}
          onClick={() => onDelete(product.productId)}
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}
