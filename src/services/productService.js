import { mockProducts, mockCategories } from './mockData'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true' || !import.meta.env.VITE_API_URL
const API_BASE = import.meta.env.VITE_API_URL || ''

let localProducts = [...mockProducts]
let nextId = mockProducts.length + 1

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms))

const mockService = {
  getAll: async () => { await delay(); return [...localProducts] },
  getByCategory: async (id) => { await delay(); return localProducts.filter(p => p.categoryId === id) },
  getById: async (id) => { await delay(); return localProducts.find(p => p.productId === id) || null },
  save: async (product) => {
    await delay()
    const cat = mockCategories.find(c => c.categoryId === product.categoryId)
    const nuevo = { ...product, productId: nextId++, category: cat || null }
    localProducts = [...localProducts, nuevo]
    return nuevo
  },
  delete: async (id) => {
    await delay()
    const existe = localProducts.find(p => p.productId === id)
    if (!existe) return false
    localProducts = localProducts.filter(p => p.productId !== id)
    return true
  },
}

const apiService = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/products/all`)
    if (!res.ok) throw new Error('Error al obtener productos')
    return res.json()
  },
  getByCategory: async (id) => {
    const res = await fetch(`${API_BASE}/products/category/${id}`)
    if (!res.ok) throw new Error('Error al filtrar por categoría')
    return res.json()
  },
  getById: async (id) => {
    const res = await fetch(`${API_BASE}/products/${id}`)
    if (!res.ok) throw new Error('Producto no encontrado')
    return res.json()
  },
  save: async (product) => {
    const res = await fetch(`${API_BASE}/products/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    })
    if (!res.ok) throw new Error('Error al guardar producto')
    return res.json()
  },
  delete: async (id) => {
    const res = await fetch(`${API_BASE}/products/delete/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Error al eliminar producto')
    return res.json()
  },
}

export const productService = USE_MOCK ? mockService : apiService
