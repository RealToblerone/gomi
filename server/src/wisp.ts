import { FastifyPluginAsync } from 'fastify'
import { createWispHandler } from '@mercuryworkshop/wisp-js'

export function createWispServer() {
  const handler = createWispHandler({
    // Epoxy TLS config
    epoxy: {
      enabled: true,
    },
  })

  const plugin: FastifyPluginAsync = async (fastify) => {
    fastify.all('/wisp/*', async (request, reply) => {
      const url = new URL(request.url, `http://${request.headers.host}`)
      url.pathname = url.pathname.replace('/wisp', '')
      
      const response = await handler(request, reply)
      return response
    })

    fastify.get('/wisp/health', async () => ({ status: 'ok' }))
  }

  return plugin
}
