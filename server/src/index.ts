import Fastify from 'fastify'
import { createWispServer } from './wisp.js'

const app = Fastify({ logger: true })

app.get('/health', async () => ({ status: 'ok', timestamp: Date.now() }))

const wisp = createWispServer()
app.register(wisp, { prefix: '/wisp' })

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000

try {
  await app.listen({ port: PORT, host: '0.0.0.0' })
  console.log(`Wisp server listening on port ${PORT}`)
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
