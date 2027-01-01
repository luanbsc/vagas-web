const API_PREFIX = '/api'

/** Repassa /api/* para a API. Assim o navegador fala com um endereço só, sem CORS. */
export default {
  fetch(request, env) {
    const url = new URL(request.url)
    url.pathname = url.pathname.slice(API_PREFIX.length)
    return env.API.fetch(new Request(url, request))
  },
} satisfies ExportedHandler<Env>
