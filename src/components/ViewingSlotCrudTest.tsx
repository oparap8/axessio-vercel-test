import { CSSProperties, useState } from 'react'
import {
  createViewingSlot,
  getViewingSlot,
  getViewingSlots,
  updateViewingSlot,
  deleteViewingSlot,
} from '../api/viewingSlot'

interface TestStep {
  name: string
  status: 'pending' | 'pass' | 'fail'
  detail: string
}

const SEED: Parameters<typeof createViewingSlot>[0] = {
  user: "oparap8@gmail.com",
  starts_on: "2026-04-01 09:00:00",
  duration: 60,
  property: "E-101-001",
  max_participants: 10,
  interval: 15,
};

export default function ViewingSlotCrudTest() {
  const [steps, setSteps] = useState<TestStep[]>([])
  const [loading, setLoading] = useState(false)

  function setStep(index: number, update: Partial<TestStep>) {
    setSteps((prev) => prev.map((s, i) => (i === index ? { ...s, ...update } : s)))
  }

  async function runAll() {
    const initial: TestStep[] = [
      { name: 'Create',   status: 'pending', detail: '' },
      { name: 'Read',     status: 'pending', detail: '' },
      { name: 'Get List', status: 'pending', detail: '' },
      { name: 'Update',   status: 'pending', detail: '' },
      { name: 'Delete',   status: 'pending', detail: '' },
    ]
    setSteps(initial)
    setLoading(true)

    let docName = ''

    // CREATE
    try {
      const doc = await createViewingSlot(SEED)
      docName = doc.name
      setStep(0, { status: 'pass', detail: `Created: ${docName}` })
    } catch (err) {
      setStep(0, { status: 'fail', detail: (err as Error).message })
      setLoading(false)
      return
    }

    // READ
    try {
      const doc = await getViewingSlot(docName)
      setStep(1, {
        status: 'pass',
        detail: `starts_on: ${doc.starts_on} | max_participants: ${doc.max_participants}`,
      })
    } catch (err) {
      setStep(1, { status: 'fail', detail: (err as Error).message })
    }

    // GET LIST
    try {
      const docs = await getViewingSlots({ fields: ['name', 'starts_on', 'property'], limit: 5 })
      setStep(2, { status: 'pass', detail: `${docs.length} doc(s) returned` })
    } catch (err) {
      setStep(2, { status: 'fail', detail: (err as Error).message })
    }

    // UPDATE
    try {
      const doc = await updateViewingSlot(docName, { max_participants: 20, duration: 90 })
      setStep(3, {
        status: 'pass',
        detail: `max_participants: ${doc.max_participants} | duration: ${doc.duration}`,
      })
    } catch (err) {
      setStep(3, { status: 'fail', detail: (err as Error).message })
    }

    // DELETE
    try {
      await deleteViewingSlot(docName)
      setStep(4, { status: 'pass', detail: `Deleted: ${docName}` })
    } catch (err) {
      setStep(4, { status: 'fail', detail: (err as Error).message })
    }

    setLoading(false)
  }

  const statusColor = (s: TestStep['status']) =>
    s === 'pass' ? '#2ecc71' : s === 'fail' ? '#e74c3c' : '#999'

  const statusIcon = (s: TestStep['status']) =>
    s === 'pass' ? '✓' : s === 'fail' ? '✗' : '○'

  return (
    <div style={styles.box}>
      <h2 style={styles.heading}>Viewing Slots — CRUD Test</h2>
      <button onClick={runAll} disabled={loading} style={styles.button}>
        {loading ? 'Running…' : 'Run CRUD Test'}
      </button>
      {steps.length > 0 && (
        <div style={styles.results}>
          {steps.map((step) => (
            <div key={step.name} style={styles.row}>
              <span style={{ color: statusColor(step.status), ...styles.icon }}>
                {statusIcon(step.status)}
              </span>
              <span style={styles.label}>{step.name}</span>
              <span style={{ color: '#555', fontSize: '0.85rem' }}>{step.detail}</span>
            </div>
          ))}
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
  heading: { fontSize: '1.2rem', marginBottom: 16 },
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
  results: { marginTop: 20 },
  row: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 10,
    padding: '6px 0',
    borderBottom: '1px solid #eee',
  },
  icon: { fontWeight: 700, width: 16, flexShrink: 0 },
  label: { fontWeight: 600, width: 60, flexShrink: 0 },
}
