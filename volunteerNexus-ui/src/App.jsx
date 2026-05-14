import React, { useState, useEffect } from 'react'
import Login from './Login'
import MenuBrowse from './components/MenuBrowse'
import CartPage from './components/CartPage'
import OrderHistory from './components/OrderHistory'
import MockPaymentForm from './components/MockPaymentForm'
import OrderConfirmation from './components/OrderConfirmation'
import MenuManagement from './components/MenuManagement'
import StaffOrderDashboard from './components/StaffOrderDashboard'

function App() {
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('menu')
  const [theme, setTheme] = useState('dark')
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cc_cart')) || [] }
    catch { return [] }
  })
  const [lastOrderId, setLastOrderId] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('cc_cart', JSON.stringify(cart))
  }, [cart])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const addToCart = (menuItem) => setCart(prev => {
    const existing = prev.find(c => c.menuItem.id === menuItem.id)
    if (existing) return prev.map(c => c.menuItem.id === menuItem.id ? { ...c, quantity: c.quantity + 1 } : c)
    return [...prev, { menuItem, quantity: 1 }]
  })

  const removeFromCart = (id) => setCart(prev => prev.filter(c => c.menuItem.id !== id))

  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id)
    setCart(prev => prev.map(c => c.menuItem.id === id ? { ...c, quantity: qty } : c))
  }

  const clearCart = () => {
    setCart([])
    localStorage.removeItem('cc_cart')
  }

  const handleOrderPlaced = (orderId) => {
    setLastOrderId(orderId)
    clearCart()
    setTab('confirmation')
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setTab(userData.role === 'STAFF' ? 'menuMgmt' : 'menu')
  }

  const cartTotal = cart.reduce((s, c) => s + c.quantity, 0)

  const employeeTabs = [
    { key: 'menu', label: 'Menu' },
    { key: 'cart', label: 'Cart' },
    { key: 'myOrders', label: 'My Orders' },
  ]
  const staffTabs = [
    { key: 'menuMgmt', label: 'Menu Management' },
    { key: 'orders', label: 'Order Dashboard' },
  ]
  const visibleTabs = user?.role === 'STAFF' ? staffTabs : employeeTabs

  if (!user) return <Login onLogin={handleLogin} theme={theme} onToggleTheme={toggleTheme} />

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        background: 'var(--bg-dark)', borderBottom: '1px solid var(--border)',
        padding: '0 32px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 64
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src="/autozone-logo.svg" alt="AutoZone" className="az-logo" style={{ height: 22 }} />
          <span style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.2)' }} />
          <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: '0.5px', color: '#fff' }}>
            AZ <span style={{ color: 'var(--vn-primary)' }}>Fuel</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user.role === 'EMPLOYEE' && (
            <button className="btn-ghost" style={{ padding: '6px 14px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 4 }}
              onClick={() => setTab('cart')}>
              Cart
              {cartTotal > 0 && <span className="cart-badge">{cartTotal}</span>}
            </button>
          )}
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {user.firstName} {user.lastName}
            <span className="badge badge-primary" style={{ marginLeft: 8 }}>{user.role}</span>
          </span>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
          <button className="btn-ghost" style={{ padding: '6px 14px', fontSize: 13 }} onClick={() => setUser(null)}>
            Sign Out
          </button>
        </div>
      </header>

      <nav style={{
        background: 'var(--bg-dark)', borderBottom: '1px solid var(--border)',
        padding: '0 32px', display: 'flex', gap: 4
      }}>
        {visibleTabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            background: 'transparent', border: 'none', padding: '14px 18px',
            fontSize: 14, fontWeight: 500, cursor: 'pointer',
            color: tab === t.key ? 'var(--vn-primary)' : 'var(--text-muted)',
            borderBottom: tab === t.key ? '2px solid var(--vn-primary)' : '2px solid transparent',
            borderRadius: 0, transition: 'color 0.2s'
          }}>
            {t.label}
            {t.key === 'cart' && cartTotal > 0 && (
              <span className="cart-badge">{cartTotal}</span>
            )}
          </button>
        ))}
      </nav>

      <main style={{ padding: '32px', maxWidth: 1200, margin: '0 auto', width: '100%', flex: 1 }}>
        {tab === 'menu'         && <MenuBrowse cart={cart} onAddToCart={addToCart} user={user} onNavigate={setTab} />}
        {tab === 'cart'         && <CartPage cart={cart} onUpdateQty={updateQty} onRemove={removeFromCart} onClearCart={clearCart} user={user} onNavigate={setTab} />}
        {tab === 'myOrders'     && <OrderHistory user={user} />}
        {tab === 'payment'      && <MockPaymentForm cart={cart} user={user} onOrderPlaced={handleOrderPlaced} onNavigate={setTab} />}
        {tab === 'confirmation' && <OrderConfirmation orderId={lastOrderId} onNavigate={setTab} />}
        {tab === 'menuMgmt'     && <MenuManagement />}
        {tab === 'orders'       && <StaffOrderDashboard />}
      </main>

      <footer style={{
        background: 'var(--bg-dark)', borderTop: '1px solid var(--border)',
        padding: '16px 32px', textAlign: 'center',
        color: 'var(--text-subtle)', fontSize: 13
      }}>
        AZ Fuel — IT Leadership Hackathon 2026
      </footer>
    </div>
  )
}

export default App
