import React, { useState, useEffect, useCallback } from 'react'
import OrderStatusBadge from './OrderStatusBadge'

const STATUS_ORDER = ['PENDING', 'PREPARING', 'READY']

function StatusStepper({ status }) {
  const idx = STATUS_ORDER.indexOf(status)
  return (
    <div className="status-stepper">
      {STATUS_ORDER.map((s, i) => (
        <React.Fragment key={s}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div className={`step-dot ${i < idx ? 'done' : i === idx ? 'active' : ''}`} />
            <span style={{ fontSize: 11, color: i <= idx ? 'var(--text)' : 'var(--text-muted)', whiteSpace: 'nowrap' }}>
              {s === 'READY' ? 'Ready for Pickup' : s.charAt(0) + s.slice(1).toLowerCase()}
            </span>
          </div>
          {i < STATUS_ORDER.length - 1 && (
            <div className={`step-line${i < idx ? ' done' : ''}`} style={{ marginBottom: 16 }} />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

function OrderHistory({ user }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = useCallback(() => {
    fetch(`/api/orders?userId=${user.id}`)
      .then(r => r.json())
      .then(data => { setOrders(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [user.id])

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 5000)
    return () => clearInterval(interval)
  }, [fetchOrders])

  if (loading) return <p style={{ color: 'var(--text-muted)' }}>Loading your orders...</p>

  if (orders.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0' }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📋</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>No orders yet</h2>
        <p style={{ color: 'var(--text-muted)' }}>Your order history will appear here once you place an order.</p>
      </div>
    )
  }

  const activeOrder = orders.find(o => ['PENDING', 'PREPARING', 'READY'].includes(o.status))

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>My Orders</h2>

      {activeOrder && (
        <div className="card" style={{ marginBottom: 24, borderColor: 'var(--vn-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <span style={{ fontWeight: 700, fontSize: 16 }}>Order #{activeOrder.id}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 12 }}>
                {new Date(activeOrder.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <OrderStatusBadge status={activeOrder.status} />
          </div>
          <StatusStepper status={activeOrder.status} />
          {activeOrder.status === 'READY' && (
            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid var(--vn-accent)', borderRadius: 8, padding: '12px 16px', marginTop: 8, color: 'var(--vn-accent)', fontWeight: 600, fontSize: 14 }}>
              Your order is ready! Please pick it up at the cafeteria counter.
            </div>
          )}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {orders.map(order => (
          <div key={order.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <span style={{ fontWeight: 700 }}>Order #{order.id}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 12 }}>
                  {new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <OrderStatusBadge status={order.status} />
                <span style={{ fontWeight: 700 }}>${Number(order.totalAmount).toFixed(2)}</span>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
              {(order.orderItems || []).map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
                  <span>{item.menuItem?.name} × {item.quantity}</span>
                  <span>${(Number(item.priceAtTime) * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrderHistory
