import React, { useState, useEffect, useCallback } from 'react'
import OrderStatusBadge from './OrderStatusBadge'

const FILTERS = ['All', 'PENDING', 'PREPARING', 'READY', 'COMPLETED']

const NEXT_STATUS = {
  PENDING:   { label: 'Start Preparing', next: 'PREPARING' },
  PREPARING: { label: 'Mark Ready',      next: 'READY' },
  READY:     { label: 'Mark Complete',   next: 'COMPLETED' },
}

function StaffOrderDashboard() {
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  const fetchOrders = useCallback(() => {
    fetch('/api/orders')
      .then(r => r.json())
      .then(data => { setOrders(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    fetchOrders()
    const interval = setInterval(fetchOrders, 5000)
    return () => clearInterval(interval)
  }, [fetchOrders])

  const updateStatus = async (orderId, newStatus) => {
    await fetch(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    fetchOrders()
  }

  const displayed = filter === 'All' ? orders : orders.filter(o => o.status === filter)

  if (loading) return <p style={{ color: 'var(--text-muted)' }}>Loading orders...</p>

  return (
    <div>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Order Dashboard</h2>

      <div className="filter-bar" style={{ marginBottom: 24 }}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-chip${filter === f ? ' active' : ''}`}
            onClick={() => setFilter(f)}
          >{f === 'All' ? 'All Orders' : f.charAt(0) + f.slice(1).toLowerCase()}</button>
        ))}
      </div>

      {displayed.length === 0
        ? <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>No orders to show.</p>
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {displayed.map(order => (
              <div key={order.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>Order #{order.id}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 10 }}>
                      {order.user?.firstName} {order.user?.lastName}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: 12, marginLeft: 10 }}>
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '10px 0', marginBottom: 12 }}>
                  {(order.orderItems || []).map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 4 }}>
                      <span>{item.menuItem?.name} <span style={{ color: 'var(--text-muted)' }}>× {item.quantity}</span></span>
                      <span style={{ color: 'var(--text-muted)' }}>${(Number(item.priceAtTime) * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700 }}>Total: ${Number(order.totalAmount).toFixed(2)}</span>
                  {NEXT_STATUS[order.status] && (
                    <button
                      className="btn-primary"
                      style={{ padding: '8px 20px' }}
                      onClick={() => updateStatus(order.id, NEXT_STATUS[order.status].next)}
                    >
                      {NEXT_STATUS[order.status].label}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      }
    </div>
  )
}

export default StaffOrderDashboard
