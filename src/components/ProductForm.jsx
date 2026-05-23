import { useState } from 'react'
import styles from './ProductForm.module.css'

const empty = { name: '', categoryId: '', price: '', stock: '', active: true }

export default function ProductForm({ onSave, onClose, loading, categories = [] }) {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  const handle = (e) => {
    const { name, value, type, checked } = e.target
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.categoryId || !form.price || !form.stock) {
      setError('Todos los campos son obligatorios.')
      return
    }
    setError('')
    await onSave({
      name: form.name,
      categoryId: parseInt(form.categoryId),
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      active: form.active,
    })
    setForm(empty)
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <p className={styles.modal_title}>Nuevo producto</p>

        {error && <p className={styles.error}>{error}</p>}

        <form onSubmit={submit}>
          <div className={styles.form_grid}>
            <div className={`${styles.form_group} ${styles.full}`}>
              <label className={styles.label}>Nombre</label>
              <input name="name" value={form.name} onChange={handle} placeholder="Ej. Arroz extra" />
            </div>

            <div className={`${styles.form_group} ${styles.full}`}>
              <label className={styles.label}>Categoría</label>
              <select name="categoryId" value={form.categoryId} onChange={handle}>
                <option value="">Seleccionar...</option>
                {categories.map(c => (
                  <option key={c.categoryId} value={c.categoryId}>{c.category}</option>
                ))}
              </select>
            </div>

            <div className={styles.form_group}>
              <label className={styles.label}>Precio (S/)</label>
              <input name="price" type="number" step="0.01" value={form.price} onChange={handle} placeholder="0.00" />
            </div>

            <div className={styles.form_group}>
              <label className={styles.label}>Stock</label>
              <input name="stock" type="number" value={form.stock} onChange={handle} placeholder="0" />
            </div>

            <div className={styles.form_group}>
              <label className={styles.label}>Estado</label>
              <div className={styles.checkbox_group}>
                <input name="active" type="checkbox" checked={form.active} onChange={handle} />
                <span style={{ fontSize: 14 }}>Activo</span>
              </div>
            </div>
          </div>

          <div className={styles.form_actions}>
            <button type="button" className={styles.btn_cancel} onClick={onClose}>Cancelar</button>
            <button type="submit" className={styles.btn_save} disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
