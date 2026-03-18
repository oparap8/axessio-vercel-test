import { FrappeApp } from 'frappe-js-sdk'

// Singleton — requests go to localhost so Vite's dev proxy forwards to axessio.de
const frappe = new FrappeApp(window.location.origin)

export default frappe
