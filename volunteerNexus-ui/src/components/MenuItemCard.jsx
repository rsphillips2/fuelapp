import React from 'react'

function MenuItemCard({ item, onAddToCart, cartQty }) {
  return (
    <div className="menu-card">
      <img
        className="menu-card-img"
        src={item.imageUrl || 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop'}
        alt={item.name}
        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop' }}
      />
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6, gap: 8 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{item.name}</h3>
          <span className="price-tag" style={{ flexShrink: 0 }}>${Number(item.price).toFixed(2)}</span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.5 }}>{item.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 14, minHeight: 22 }}>
          {(item.categories || []).map(c => (
            <span key={c.id} className="badge badge-accent">{c.name}</span>
          ))}
          {(item.dietaryTags || []).map(t => (
            <span key={t.id} className="badge badge-primary">{t.name}</span>
          ))}
        </div>
        <button
          className="btn-primary"
          style={{ width: '100%' }}
          onClick={() => onAddToCart(item)}
        >
          {cartQty > 0 ? `Add Another (${cartQty} in cart)` : 'Add to Cart'}
        </button>
      </div>
    </div>
  )
}

export default MenuItemCard
