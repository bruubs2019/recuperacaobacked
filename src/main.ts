import Fastify from 'fastify'
import { clienteRoutes } from './routes/clienteRoutes'
import { produtoRoutes } from './routes/produtoRoutes'

const app = Fastify()

async function main() {
  await app.register(clienteRoutes)
  await app.register(produtoRoutes)

  await app.listen({ port: 3333 })
  console.log('Servidor rodando em http://localhost:3333')
}

main()