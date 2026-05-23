import { useState, useEffect, useCallback } from 'react'
import { productService } from '../services/productService'
import { mockCategories } from '../services/mockData'
import ProductCard from '../components/ProductCard'
import ProductForm from '../components/ProductForm'
import styles from './Products.module.css'

export default function Products() {
  const [products, setProducts]     = useState([])
  const [loading, setLoading]       = useState(true)
  const [saving, setSaving]         = useState(false)
  const [showForm, setShowForm]     = useState(false)
  const [categoryFilter, setCategoryFilter] = useState('')
  const [toast, setToast]           = useState('')

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const loadAll = useCallback(async () => {
    setLoading(true)
    try {
      const data = await productService.getAll()
      setProducts(data)
    } catch {
      showToast('Error al cargar productos')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadAll() }, [loadAll])

  const handleFilter = async (e) => {
    const val = e.target.value
    setCategoryFilter(val)
    if (!val) return loadAll()
    setLoading(true)
    try {
      const data = await productService.getByCategory(parseInt(val))
      setProducts(data)
    } catch {
      showToast('No hay productos en esa categoría')
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (product) => {
    setSaving(true)
    try {
      await productService.save(product)
      showToast('Producto guardado correctamente')
      setShowForm(false)
      loadAll()
    } catch {
      showToast('Error al guardar el producto')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar este producto?')) return
    try {
      await productService.delete(id)
      showToast('Producto eliminado')
      setProducts(p => p.filter(x => x.productId !== id))
    } catch {
      showToast('Error al eliminar el producto')
    }
  }

  const activeCount = products.filter(p => p.active).length
  const totalStock  = products.reduce((s, p) => s + (p.stock || 0), 0)

  return (
    <div className={styles.page}>

      <div className={styles.stats}>
        <div className={styles.stat_card}>
          <p className={styles.stat_label}>Total productos</p>
          <p className={styles.stat_value}>{products.length}</p>
        </div>
        <div className={styles.stat_card}>
          <p className={styles.stat_label}>Activos</p>
          <p className={styles.stat_value}>{activeCount}</p>
        </div>
        <div className={styles.stat_card}>
          <p className={styles.stat_label}>Stock total</p>
          <p className={styles.stat_value}>{totalStock.toLocaleString()}</p>
        </div>
        <div className={styles.stat_card}>
          <p className={styles.stat_label}>Categorías</p>
          <p className={styles.stat_value}>{mockCategories.length}</p>
        </div>
      </div>

      <div className={styles.toolbar}>
        <p className={styles.toolbar_title}>Productos</p>

        <div className={styles.filter_group}>
          <span className={styles.filter_label}>Categoría:</span>
          <select className={styles.filter_select} value={categoryFilter} onChange={handleFilter}>
            <option value="">Todas</option>
            {mockCategories.map(c => (
              <option key={c.categoryId} value={c.categoryId}>{c.category}</option>
            ))}
          </select>
        </div>

        {categoryFilter && (
          <button className={styles.btn_clear} onClick={() => { setCategoryFilter(''); loadAll() }}>
            Limpiar filtro
          </button>
        )}

        <button className={styles.btn_new} onClick={() => setShowForm(true)}>
          + Nuevo producto
        </button>
      </div>

      {loading ? (
        <p className={styles.loading}>Cargando productos...</p>
      ) : products.length === 0 ? (
        <p className={styles.empty}>No hay productos para mostrar.</p>
      ) : (
        <div className={styles.grid}>
          {products.map(p => (
            <ProductCard key={p.productId} product={p} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {showForm && (
        <ProductForm
          categories={mockCategories}
          onSave={handleSave}
          onClose={() => setShowForm(false)}
          loading={saving}
        />
      )}

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  )
}
