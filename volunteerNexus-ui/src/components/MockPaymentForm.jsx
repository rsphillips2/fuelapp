import React, { useState } from 'react'

function MockPaymentForm({ cart, user, onOrderPlaced, onNavigate }) {
  const [cardName, setCardName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const total = cart.reduce((s, c) => s + Number(c.menuItem.price) * c.quantity, 0)

  const handlePay = async (e) => {
    e.preventDefault()
    if (!cardName || !cardNumber || !expiry || !cvv) {
      setError('Please fill in all payment fields.')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          items: cart.map(c => ({ menuItemId: c.menuItem.id, quantity: c.quantity }))
        })
      })
      const data = await res.json()
      if (res.ok) {
        onOrderPlaced(data.id)
      } else {
        setError(data.error || 'Failed to place order. Please try again.')
      }
    } catch {
      setError('Could not connect to the server. Please try again.')
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Checkout</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24, alignItems: 'start' }}>

        {/* Payment form */}
        <form onSubmit={handlePay}>
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Payment Details</h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>
              This is a demo — no real payment is processed.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label>Cardholder Name</label>
                <input placeholder="Jane Smith" value={cardName} onChange={e => setCardName(e.target.value)} />
              </div>
              <div>
                <label>Card Number</label>
                <input placeholder="1234 5678 9012 3456" maxLength={19} value={cardNumber}
                  onChange={e => setCardNumber(e.target.value.replace(/[^\d ]/g, ''))} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <label>Expiry (MM/YY)</label>
                  <input placeholder="MM/YY" maxLength={5} value={expiry} onChange={e => setExpiry(e.target.value)} />
                </div>
                <div>
                  <label>CVV</label>
                  <input placeholder="•••" maxLength={4} type="password" value={cvv} onChange={e => setCvv(e.target.value)} />
                </div>
              </div>
              {error && (
                <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid var(--vn-danger)', color: 'var(--vn-danger)', padding: '10px 14px', borderRadius: 6, fontSize: 13 }}>
                  {error}
                </div>
              )}
              <button type="submit" className="btn-primary" style={{ padding: 14, fontSize: 15 }} disabled={loading}>
                {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
              <button type="button" className="btn-ghost" style={{ padding: 10 }} onClick={() => onNavigate('cart')}>
                Back to Cart
              </button>
            </div>
          </div>
        </form>

        {/* Order summary */}
        <div className="order-summary-box">
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Order Summary</h3>
          {cart.map(({ menuItem, quantity }) => (
            <div key={menuItem.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
              <span style={{ color: 'var(--text-muted)' }}>{menuItem.name} <span style={{ fontWeight: 600 }}>× {quantity}</span></span>
              <span>${(Number(menuItem.price) * quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 12, display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 16 }}>
            <span>Total</span>
            <span className="price-tag">${total.toFixed(2)}</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default MockPaymentForm
