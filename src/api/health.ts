/** Diz se a API respondeu que está funcionando. */
export async function checkHealth(signal: AbortSignal): Promise<boolean> {
  const response = await fetch('/api/health', { signal })
  if (!response.ok) return false

  const body: { status?: string } = await response.json()
  return body.status === 'ok'
}
