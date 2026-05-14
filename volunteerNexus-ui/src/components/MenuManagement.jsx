import React, { useState, useEffect } from 'react'

const emptyForm = { name: '', description: '', price: '', imageUrl: '', active: true, selectedTagIds: [], selectedCategoryIds: [] }

function MenuManagement() {
  const [items, setItems] = useState([])
  const [dietaryTags, setDietaryTags] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const fetchAll = () => {
    Promise.all([
      fetch('/api/menu-items/all').then(r => r.json()),
      fetch('/api/dietary-tags').then(r => r.json()),
      fetch('/api/menu-categories').then(r => r.json()),
    ]).then(([itemData, tagData, catData]) => {
      setItems(itemData)
      setDietaryTags(tagData)
      setCategories(catData)
      setLoading(false)
    })
  }

  useEffect(() => { fetchAll() }, [])

  const toggleTag = (id) => setForm(f => ({
    ...f,
    selectedTagIds: f.selectedTagIds.includes(id)
      ? f.selectedTagIds.filter(x => x !== id)
      : [...f.selectedTagIds, id]
  }))

  const toggleCategory = (id) => setForm(f => ({
    ...f,
    selectedCategoryIds: f.selectedCategoryIds.includes(id)
      ? f.selectedCategoryIds.filter(x => x !== id)
      : [...f.selectedCategoryIds, id]
  }))

  const openAdd = () => {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  const openEdit = (item) => {
    setEditing(item.id)
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      imageUrl: item.imageUrl || '',
      active: item.active,
      selectedTagIds: (item.dietaryTags || []).map(t => t.id),
      selectedCategoryIds: (item.categories || []).map(c => c.id),
    })
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const body = {
      name: form.name,
      description: form.description,
      price: parseFloat(form.price),
      imageUrl: form.imageUrl,
      active: form.active,
      dietaryTags: form.selectedTagIds.map(id => ({ id })),
      categories: form.selectedCategoryIds.map(id => ({ id })),
    }
    const url = editing ? `/api/menu-items/${editing}` : '/api/menu-items'
    const method = editing ? 'PUT' : 'POST'
    await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    setShowForm(false)
    setEditing(null)
    setForm(emptyForm)
    fetchAll()
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this menu item?')) return
    await fetch(`/api/menu-items/${id}`, { method: 'DELETE' })
    fetchAll()
  }

  if (loading) return <p style={{ color: 'var(--text-muted)' }}>Loading menu...</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800 }}>Menu Management</h2>
        <button className="btn-primary" onClick={openAdd}>+ Add Item</button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>{editing ? 'Edit Item' : 'New Menu Item'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ marginBottom: 14 }}>
              <div>
                <label>Name</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required placeholder="e.g. Grilled Chicken Wrap" />
              </div>
              <div>
                <label>Price ($)</label>
                <input type="number" step="0.01" min="0" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required placeholder="9.99" />
              </div>
              <div className="full-width">
                <label>Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required rows={2} placeholder="Describe the item..." style={{ resize: 'vertical' }} />
              </div>
              <div className="full-width">
                <label>Image URL</label>
                <input value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} placeholder="https://images.unsplash.com/..." />
              </div>
            </div>

            {form.imageUrl && (
              <div style={{ marginBottom: 14 }}>
                <label>Image Preview</label>
                <img src={form.imageUrl} alt="preview" style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8, display: 'block', marginTop: 4, background: 'var(--bg-dark)' }} />
              </div>
            )}

            <div style={{ marginBottom: 14 }}>
              <label>Categories</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                {categories.map(c => (
                  <label key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', textTransform: 'none', fontSize: 13, letterSpacing: 0 }}>
                    <input type="checkbox" checked={form.selectedCategoryIds.includes(c.id)} onChange={() => toggleCategory(c.id)} style={{ width: 'auto' }} />
                    {c.name}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label>Dietary Tags</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                {dietaryTags.map(t => (
                  <label key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', textTransform: 'none', fontSize: 13, letterSpacing: 0 }}>
                    <input type="checkbox" checked={form.selectedTagIds.includes(t.id)} onChange={() => toggleTag(t.id)} style={{ width: 'auto' }} />
                    {t.name}
                  </label>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', textTransform: 'none', letterSpacing: 0, fontSize: 13 }}>
                <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} style={{ width: 'auto' }} />
                Active (visible to employees)
              </label>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="submit" className="btn-primary">Save Item</button>
              <button type="button" className="btn-ghost" onClick={() => { setShowForm(false); setEditing(null); setForm(emptyForm) }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th style={{ width: 70 }}>Image</th>
            <th>Name</th>
            <th>Categories</th>
            <th>Dietary Tags</th>
            <th>Price</th>
            <th>Active</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} style={{ opacity: item.active ? 1 : 0.5 }}>
              <td>
                {item.imageUrl
                  ? <img src={item.imageUrl} alt={item.name} style={{ width: 48, height: 36, objectFit: 'cover', borderRadius: 4, background: 'var(--bg-dark)' }} />
                  : <div style={{ width: 48, height: 36, background: 'var(--bg-dark)', borderRadius: 4 }} />
                }
              </td>
              <td style={{ fontWeight: 600 }}>{item.name}</td>
              <td>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {(item.categories || []).map(c => <span key={c.id} className="badge badge-accent">{c.name}</span>)}
                </div>
              </td>
              <td>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {(item.dietaryTags || []).map(t => <span key={t.id} className="badge badge-primary">{t.name}</span>)}
                </div>
              </td>
              <td style={{ fontWeight: 700 }}>${Number(item.price).toFixed(2)}</td>
              <td>{item.active ? '✓' : '—'}</td>
              <td>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn-ghost" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => openEdit(item)}>Edit</button>
                  <button className="btn-danger" style={{ padding: '5px 12px', fontSize: 12 }} onClick={() => handleDelete(item.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MenuManagement
