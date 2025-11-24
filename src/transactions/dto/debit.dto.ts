import * as zod from 'zod'

import { Transaction } from '../schemas/transaction.schema'

export const debitDtoSchema = Transaction.pick({
	userId: true,
	amount: true,
	paymentId: true
})

export const debitResponseDtoSchema = zod.object({
	id: zod.number(),
	userId: zod.number(),
	amount: zod.preprocess(val => Number(val), zod.number()),
	paymentId: zod.string()
})

export const debitDtoJsonSchema = zod.toJSONSchema(debitDtoSchema, {
	target: 'openapi-3.0'
})
