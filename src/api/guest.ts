import { callPost } from '../lib/frappe-crud'

// ── change this to the Frappe method you want to test ───────────────────────
export const GUEST_METHOD = 'vwappt_validate_token'
// ────────────────────────────────────────────────────────────────────────────

export const testGuestAccess = (method: string) =>
  callPost(method, { token: '87f2b8af7138f79e97e245521c40e5ae' })
