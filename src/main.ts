import 'dotenv/config'
import fastify from 'fastify'
import swagger from '@fastify/swagger'
import swaggerUI from '@fastify/swagger-ui'

import transactionsRoutes from './transactions/transactions.routes'
import { exceptionFilter } from './common/errors/exception.filter'

async function bootstrap() {
	const server = fastify({ logger: true })
	const PORT = +process.env.PORT || 3000

	server.register(swagger, {
		openapi: {
			info: {
				title: 'My API',
				description: 'API documentation',
				version: '1.0.0'
			}
		}
	})

	server.register(swaggerUI, {
		routePrefix: '/doc',
		uiConfig: {
			docExpansion: 'list',
			deepLinking: false
		}
	})

	server.register(transactionsRoutes, { prefix: '/transactions' })

	server.setErrorHandler(exceptionFilter.catch)
	server.listen({ port: PORT }, err => {
		if (err) {
			console.error(err)
			process.exit(1)
		}
	})
}

void bootstrap()
