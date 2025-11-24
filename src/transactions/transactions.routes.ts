import { FastifyInstance } from 'fastify'

import { creditDtoJsonSchema } from './dto/credit.dto'
import { debitDtoJsonSchema } from './dto/debit.dto'
import { transactionsController } from './transactions.controller'

export default async function transactionsRoutes(app: FastifyInstance) {
	app.post(
		'/deposits',
		{
			schema: {
				body: creditDtoJsonSchema
			}
		},
		transactionsController.credit
	)
	app.post(
		'/payments',
		{ schema: { body: debitDtoJsonSchema } },
		transactionsController.debit
	)
}
