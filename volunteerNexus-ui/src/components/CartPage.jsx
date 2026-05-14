import React from 'react'

function CartPage({ cart, onUpdateQty, onRemove, user, onNavigate }) {
  const total = cart.reduce((s, c) => s + Number(c.menuItem.price) * c.quantity, 0)

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>Add some items from the menu to get started.</p>
        <button className="btn-primary" style={{ padding: '12px 32px' }} onClick={() => onNavigate('menu')}>
          Browse Menu
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Your Cart</h2>

      <div className="card" style={{ marginBottom: 24 }}>
        {cart.map(({ menuItem, quantity }) => (
          <div key={menuItem.id} className="cart-item-row">
            <img
              src={menuItem.imageUrl || ''}
              alt={menuItem.name}
              style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover', background: 'var(--bg-dark)', flexShrink: 0 }}
              onError={e => { e.target.style.display = 'none' }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{menuItem.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>${Number(menuItem.price).toFixed(2)} each</div>
            </div>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => onUpdateQty(menuItem.id, quantity - 1)}>−</button>
              <span style={{ fontWeight: 600, minWidth: 20, textAlign: 'center' }}>{quantity}</span>
              <button className="qty-btn" onClick={() => onUpdateQty(menuItem.id, quantity + 1)}>+</button>
            </div>
            <div style={{ fontWeight: 700, minWidth: 60, textAlign: 'right' }}>
              ${(Number(menuItem.price) * quantity).toFixed(2)}
            </div>
            <button
              style={{ background: 'transparent', border: 'none', color: 'var(--vn-danger)', fontSize: 13, padding: '0 4px', cursor: 'pointer', fontWeight: 600 }}
              onClick={() => onRemove(menuItem.id)}
            >Remove</button>
          </div>
        ))}
      </div>

      <div className="order-summary-box">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14, color: 'var(--text-muted)' }}>
          <span>Items ({cart.reduce((s, c) => s + c.quantity, 0)})</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 12, display: 'flex', justifyContent: 'space-between', fontSize: 18, fontWeight: 800 }}>
          <span>Total</span>
          <span className="price-tag">${total.toFixed(2)}</span>
        </div>
        <button className="btn-primary" style={{ width: '100%', padding: 14, marginTop: 20, fontSize: 15 }}
          onClick={() => onNavigate('payment')}>
          Proceed to Checkout
        </button>
        <button className="btn-ghost" style={{ width: '100%', padding: 10, marginTop: 10, fontSize: 13 }}
          onClick={() => onNavigate('menu')}>
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

export default CartPage
