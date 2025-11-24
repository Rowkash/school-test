import { db } from '../database'
import { HttpError } from '../common/errors/http-error.class'
import {
	TransactionStatusEnum,
	TTransaction
} from './schemas/transaction.schema'
import { TUser } from '../users/schemas/user.schema'

export interface ICredit {
	userId: number
	amount: number
	transactionId: string
}

export interface IDebit {
	userId: number
	amount: number
	paymentId: string
}

class TransactionsService {
	async credit(data: ICredit) {
		return await db.transaction(async trx => {
			const existingTx = await trx<TTransaction>('transactions')
				.where('transactionId', data.transactionId)
				.forUpdate()
				.first()

			if (existingTx) return existingTx

			const user = await trx('users')
				.where('id', data.userId)
				.forUpdate()
				.first()

			if (!user) {
				throw new HttpError(400, 'User not found')
			}

			const [pendingTx] = await trx('transactions')
				.insert({
					userId: data.userId,
					transactionId: data.transactionId,
					amount: data.amount,
					status: TransactionStatusEnum.PENDING
				})
				.returning('*')

			await trx('users')
				.where('id', data.userId)
				.increment('balance', data.amount)

			const [successTx] = await trx('transactions')
				.where({ id: pendingTx.id })
				.update({ status: TransactionStatusEnum.SUCCESS })
				.returning('*')

			return successTx
		})
	}

	async debit(data: IDebit) {
		return await db.transaction(async trx => {
			const existTransaction = await trx<TTransaction>('transactions')
				.where('paymentId', data.paymentId)
				.forUpdate()
				.first()

			if (existTransaction) return existTransaction

			const user = await trx<TUser>('users')
				.where('id', data.userId)
				.forUpdate()
				.first()

			if (!user) {
				throw new HttpError(400, 'User not found')
			}

			if (user.balance < data.amount) {
				throw new HttpError(400, 'Insufficient funds in the account')
			}

			const [pendingPayment] = await trx('transactions')
				.insert({
					userId: data.userId,
					paymentId: data.paymentId,
					amount: data.amount,
					status: TransactionStatusEnum.PENDING
				})
				.returning('*')

			await trx('users')
				.where('id', data.userId)
				.decrement('balance', data.amount)

			const [successPayment] = await trx('transactions')
				.where({ id: pendingPayment.id })
				.update({ status: TransactionStatusEnum.SUCCESS })
				.returning('*')

			return successPayment
		})
	}
}

export const transactionsService = new TransactionsService()
