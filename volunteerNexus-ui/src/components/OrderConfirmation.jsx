import React from 'react'

function OrderConfirmation({ orderId, onNavigate }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div className="card" style={{ textAlign: 'center', maxWidth: 480, padding: 48 }}>
        <div style={{ fontSize: 72, marginBottom: 16, color: 'var(--vn-accent)' }}>✓</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Order Placed!</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 8, fontSize: 15 }}>
          Your order has been received by the cafeteria.
        </p>
        {orderId && (
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 32 }}>
            Order <span style={{ fontWeight: 700, color: 'var(--text)' }}>#{orderId}</span>
          </p>
        )}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn-primary" style={{ padding: '12px 24px' }} onClick={() => onNavigate('myOrders')}>
            Track My Order
          </button>
          <button className="btn-ghost" style={{ padding: '12px 24px' }} onClick={() => onNavigate('menu')}>
            Order More
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation
