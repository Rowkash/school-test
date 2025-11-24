import * as zod from 'zod'

import { Transaction } from '../schemas/transaction.schema'

export const creditDtoSchema = Transaction.pick({
	userId: true,
	amount: true,
	transactionId: true
})

export const creditResponseDtoSchema = zod.object({
	id: zod.number(),
	userId: zod.number(),
	amount: zod.preprocess(val => Number(val), zod.number()),
	transactionId: zod.string()
})

export const creditDtoJsonSchema = zod.toJSONSchema(creditDtoSchema, {
	target: 'openapi-3.0'
})
