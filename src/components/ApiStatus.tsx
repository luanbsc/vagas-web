import { useEffect, useState } from 'react'
import { checkHealth } from '../api/health'

type Status = 'checking' | 'online' | 'offline'

const MESSAGES: Record<Status, string> = {
  checking: 'Verificando a API…',
  online: 'API conectada',
  offline: 'A API não respondeu',
}

export function ApiStatus() {
  const [status, setStatus] = useState<Status>('checking')

  useEffect(() => {
    const controller = new AbortController()

    checkHealth(controller.signal)
      .then((isOnline) => setStatus(isOnline ? 'online' : 'offline'))
      .catch(() => {
        // Sair da tela cancela a chamada, e isso não é uma falha da API.
        if (!controller.signal.aborted) setStatus('offline')
      })

    return () => controller.abort()
  }, [])

  return <p role="status">{MESSAGES[status]}</p>
}
