export interface GuestAccessResult {
  pass: boolean
  data?: unknown
  error?: string
}

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'
