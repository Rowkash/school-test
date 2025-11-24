import { FastifyRequest, FastifyReply } from 'fastify'

import { debitDtoSchema, debitResponseDtoSchema } from './dto/debit.dto'
import { creditDtoSchema, creditResponseDtoSchema } from './dto/credit.dto'
import { transactionsService } from './transactions.service'

class TransactionsController {
	async credit(req: FastifyRequest, reply: FastifyReply) {
		const { success, error, data } = creditDtoSchema.safeParse(req.body)

		if (!success) {
			return error
		}
		const transaction = await transactionsService.credit(data)
		return reply.status(200).send(creditResponseDtoSchema.parse(transaction))
	}

	async debit(req: FastifyRequest, reply: FastifyReply) {
		const { success, error, data } = debitDtoSchema.safeParse(req.body)

		if (!success) {
			return error
		}
		const payment = await transactionsService.debit(data)
		return reply.status(200).send(debitResponseDtoSchema.parse(payment))
	}
}

export const transactionsController = new TransactionsController()
