import * as zod from 'zod'

export enum TransactionStatusEnum {
	PENDING = 'pending',
	SUCCESS = 'success',
	FAILED = 'failed'
}

export const Transaction = zod.object({
	id: zod.number(),
	paymentId: zod.string('paymentId field is required').min(6),
	userId: zod.number('userId field is required'),
	amount: zod.number('amount field is required').min(1),
	transactionId: zod.string('transactionId field is required').min(6),
	status: zod.enum(TransactionStatusEnum).default(TransactionStatusEnum.PENDING)
})

export type TTransaction = zod.infer<typeof Transaction>
