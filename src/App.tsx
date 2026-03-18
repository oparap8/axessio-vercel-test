import { CSSProperties, useState } from 'react'
import { login } from './api/auth'
import GuestAccessTest from './components/GuestAccessTest'
import ViewingSlotCrudTest from './components/ViewingSlotCrudTest'
import type { RequestStatus } from './types'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<RequestStatus>('idle')
  const [message, setMessage] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      await login(email, password)
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setMessage((err as Error).message)
    }
  }

  return (
    <>
      <div style={styles.container}>
        <img src="/files/AxessioLogoColour-transparent.png" alt="Axessio Logo" style={{ height: 60, marginBottom: 16 }} />
        <h1 style={styles.heading}>Frappe Cloud Demo</h1>
        <p style={styles.subtitle}>
          Logs in to <strong>axessio.de</strong> via the Vite proxy.
        </p>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            style={{ ...styles.button, ...(status === 'loading' ? styles.buttonDisabled : {}) }}
          >
            {status === 'loading' ? 'Logging in…' : 'Login'}
          </button>
        </form>
        {status === 'success' && <p style={{ ...styles.feedback, color: '#2ecc71' }}>Logged in successfully</p>}
        {status === 'error' && <p style={{ ...styles.feedback, color: '#e74c3c' }}>Error: {message}</p>}
      </div>
      <hr style={{ maxWidth: 520, margin: '0 auto' }} />
      <GuestAccessTest />
      <hr style={{ maxWidth: 520, margin: '0 auto' }} />
      <ViewingSlotCrudTest />
    </>
  )
}

const styles: Record<string, CSSProperties> = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    maxWidth: 520,
    margin: '80px auto',
    padding: '0 24px',
    textAlign: 'center',
  },
  heading: { fontSize: '1.8rem', marginBottom: 8 },
  subtitle: { color: '#555', marginBottom: 32, lineHeight: 1.5 },
  button: {
    padding: '12px 28px',
    fontSize: '1rem',
    background: 'oklch(0.83 0.20 121.98)',
    fontWeight: 600,
    color: '#000',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  buttonDisabled: { background: '#999', cursor: 'not-allowed' },
  feedback: { marginTop: 24, fontWeight: 600 },
  form: { display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 },
  input: {
    padding: '10px 14px',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: 6,
    outline: 'none',
  },
}
