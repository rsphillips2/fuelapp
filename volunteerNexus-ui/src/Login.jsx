import React, { useState } from 'react'

function Login({ onLogin, theme, onToggleTheme }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [role, setRole] = useState('EMPLOYEE')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()
      if (res.ok) {
        onLogin(data)
      } else {
        setError(data.error || 'Invalid email or password.')
      }
    } catch {
      setError('Could not connect to API. Make sure the Spring Boot app is running.')
    }
    setLoading(false)
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, firstName, lastName, role, password })
      })
      const data = await res.json()
      if (res.ok) {
        onLogin(data)
      } else {
        setError(data.error || 'Registration failed.')
      }
    } catch {
      setError('Could not connect to API. Make sure the Spring Boot app is running.')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        background: 'var(--bg-dark)', borderBottom: '1px solid var(--border)',
        padding: '0 32px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', height: 64
      }}>
        <span style={{ fontWeight: 900, fontSize: 24, letterSpacing: '-0.5px' }}>
          <img src="/autozone-logo.svg" alt="AutoZone" className="az-logo" style={{ height: 22 }} />
        </span>
        <button className="theme-toggle" onClick={onToggleTheme}>
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <div style={{ width: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <img src="/autozone-logo.svg" alt="AutoZone" className="az-logo" style={{ height: 36 }} />
              <span style={{ fontWeight: 900, fontSize: 32, letterSpacing: '1px', color: '#fff' }}>
                AZ <span style={{ color: 'var(--vn-primary)' }}>Fuel</span>
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Employee Cafeteria Ordering</span>
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', marginBottom: 24, borderBottom: '1px solid var(--border)' }}>
              {['login', 'register'].map(m => (
                <button key={m} onClick={() => { setMode(m); setError('') }} style={{
                  flex: 1, background: 'transparent', border: 'none',
                  padding: '10px', fontSize: 14, fontWeight: 600,
                  color: mode === m ? 'var(--vn-primary)' : 'var(--text-muted)',
                  borderBottom: mode === m ? '2px solid var(--vn-primary)' : '2px solid transparent',
                  borderRadius: 0, textTransform: 'capitalize', cursor: 'pointer'
                }}>
                  {m === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>

            {mode === 'login' ? (
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email" value={email}
                    onChange={e => setEmail(e.target.value)} required autoFocus />
                </div>
                <div>
                  <label>Password</label>
                  <input type="password" placeholder="Enter your password" value={password}
                    onChange={e => setPassword(e.target.value)} required />
                </div>
                {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid var(--vn-danger)', color: 'var(--vn-danger)', padding: '10px 14px', borderRadius: 6, fontSize: 13 }}>{error}</div>}
                <button type="submit" className="btn-primary" disabled={loading} style={{ padding: 12 }}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
                <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                  No account?{' '}
                  <span style={{ color: 'var(--vn-primary)', cursor: 'pointer' }} onClick={() => setMode('register')}>Register here</span>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div><label>First Name</label><input placeholder="First" value={firstName} onChange={e => setFirstName(e.target.value)} required /></div>
                  <div><label>Last Name</label><input placeholder="Last" value={lastName} onChange={e => setLastName(e.target.value)} required /></div>
                </div>
                <div>
                  <label>Email Address</label>
                  <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div>
                  <label>Password</label>
                  <input type="password" placeholder="Create a password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <div>
                  <label>Role</label>
                  <select value={role} onChange={e => setRole(e.target.value)}>
                    <option value="EMPLOYEE">Employee</option>
                    <option value="STAFF">Staff</option>
                  </select>
                </div>
                {error && <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid var(--vn-danger)', color: 'var(--vn-danger)', padding: '10px 14px', borderRadius: 6, fontSize: 13 }}>{error}</div>}
                <button type="submit" className="btn-primary" disabled={loading} style={{ padding: 12 }}>
                  {loading ? 'Creating account...' : 'Create Account'}
                </button>
                <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                  Already have an account?{' '}
                  <span style={{ color: 'var(--vn-primary)', cursor: 'pointer' }} onClick={() => setMode('login')}>Sign in</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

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

export default Login
