import React, { useState, useEffect } from 'react'
import MenuItemCard from './MenuItemCard'

function MenuBrowse({ cart, onAddToCart }) {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState([])
  const [dietaryTags, setDietaryTags] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedTag, setSelectedTag] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/api/menu-items').then(r => r.json()),
      fetch('/api/menu-categories').then(r => r.json()),
      fetch('/api/dietary-tags').then(r => r.json()),
    ]).then(([itemData, catData, tagData]) => {
      setItems(itemData)
      setCategories(catData)
      setDietaryTags(tagData)
      setLoading(false)
    })
  }, [])

  const filtered = items.filter(item => {
    const catOk = !selectedCategory || (item.categories || []).some(c => c.id === selectedCategory)
    const tagOk = !selectedTag || (item.dietaryTags || []).some(t => t.id === selectedTag)
    return catOk && tagOk
  })

  const cartQtyFor = (id) => {
    const entry = cart.find(c => c.menuItem.id === id)
    return entry ? entry.quantity : 0
  }

  if (loading) return <p style={{ color: 'var(--text-muted)' }}>Loading menu...</p>

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>Today's Menu</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Browse our fresh selections and add to your cart</p>
      </div>

      <div className="filter-bar">
        <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginRight: 4 }}>Category:</span>
        <button className={`filter-chip${selectedCategory === null ? ' active' : ''}`} onClick={() => setSelectedCategory(null)}>All</button>
        {categories.map(c => (
          <button
            key={c.id}
            className={`filter-chip${selectedCategory === c.id ? ' active' : ''}`}
            onClick={() => setSelectedCategory(selectedCategory === c.id ? null : c.id)}
          >{c.name}</button>
        ))}
      </div>

      <div className="filter-bar">
        <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600, marginRight: 4 }}>Dietary:</span>
        <button className={`filter-chip${selectedTag === null ? ' active' : ''}`} onClick={() => setSelectedTag(null)}>All</button>
        {dietaryTags.map(t => (
          <button
            key={t.id}
            className={`filter-chip${selectedTag === t.id ? ' active' : ''}`}
            onClick={() => setSelectedTag(selectedTag === t.id ? null : t.id)}
          >{t.name}</button>
        ))}
      </div>

      {filtered.length === 0
        ? <p style={{ color: 'var(--text-muted)', marginTop: 40, textAlign: 'center' }}>No items match your filters.</p>
        : (
          <div className="menu-grid">
            {filtered.map(item => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAddToCart={onAddToCart}
                cartQty={cartQtyFor(item.id)}
              />
            ))}
          </div>
        )
      }
    </div>
  )
}

export default MenuBrowse
