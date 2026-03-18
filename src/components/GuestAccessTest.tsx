import { CSSProperties, useState } from 'react'
import { testGuestAccess, GUEST_METHOD } from '../api/guest'
import type { GuestAccessResult } from '../types'

export default function GuestAccessTest() {
  const [result, setResult] = useState<GuestAccessResult | null>(null)
  const [loading, setLoading] = useState(false)

  async function run() {
    setLoading(true)
    setResult(null)
    try {
      const data = await testGuestAccess(GUEST_METHOD)
      setResult({ pass: true, data })
    } catch (err) {
      setResult({ pass: false, error: (err as Error).message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.box}>
      <h2 style={styles.heading}>Guest Access Test</h2>
      <p style={styles.endpoint}>{GUEST_METHOD}</p>
      <button onClick={run} disabled={loading} style={styles.button}>
        {loading ? 'Testing…' : 'Run Test'}
      </button>
      {result && (
        <div style={{ ...styles.result, borderColor: result.pass ? '#2ecc71' : '#e74c3c' }}>
          <strong style={{ color: result.pass ? '#2ecc71' : '#e74c3c' }}>
            {result.pass ? '✓ PASS' : '✗ FAIL'}
          </strong>
          <pre style={styles.body}>
            {result.pass
              ? JSON.stringify(result.data, null, 2)
              : result.error}
          </pre>
        </div>
      )}
    </div>
  )
}

const styles: Record<string, CSSProperties> = {
  box: {
    fontFamily: 'system-ui, sans-serif',
    maxWidth: 520,
    margin: '40px auto',
    padding: '0 24px',
  },
  heading: { fontSize: '1.2rem', marginBottom: 4 },
  endpoint: { fontFamily: 'monospace', color: '#555', marginBottom: 16 },
  button: {
    padding: '10px 24px',
    fontSize: '1rem',
    fontWeight: 600,
    background: 'oklch(0.83 0.20 121.98)',
    color: '#000',
    border: 'none',
    borderRadius: 6,
    cursor: 'pointer',
  },
  result: {
    marginTop: 20,
    padding: 16,
    border: '2px solid',
    borderRadius: 6,
  },
  body: {
    marginTop: 8,
    fontSize: '0.8rem',
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
    color: '#333',
  },
}
