// Client license helper (TypeScript)
// Usage: set VITE_LICENSE_SERVER env to license server URL, call validateLicense(key, projectId)
export async function validateLicense(key: string, projectId: string) {
  if (!key) return { valid: false, reason: 'no_key' }
  const server = (import.meta as any).env.VITE_LICENSE_SERVER || ''
  if (!server) return { valid: false, reason: 'no_server' }
  try {
    const res = await fetch(`${server.replace(/\/$/, '')}/validate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ key, projectId })
    })
    if (!res.ok) return { valid: false, reason: 'network', status: res.status }
    const data = await res.json()
    // expected response: { valid: boolean, expires?: number, buyerEmail?: string, projectId?: string }
    return data
  } catch (err) {
    return { valid: false, reason: 'exception', error: String(err) }
  }
}
