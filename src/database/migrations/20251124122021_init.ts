import type { Knex } from 'knex'
import { TransactionStatusEnum } from '../../transactions/schemas/transaction.schema'

export async function up(knex: Knex): Promise<void> {
	await knex.schema.createTable('users', table => {
		table.increments('id').primary()
		table.decimal('balance', 20, 2).defaultTo(0).notNullable()
	})

	await knex.schema.createTable('transactions', table => {
		table.increments('id').primary()
		table
			.integer('userId')
			.unsigned()
			.notNullable()
			.references('id')
			.inTable('users')

		table.decimal('amount').notNullable()
		table.string('paymentId').unique()
		table.string('transactionId').unique()
		table
			.enu('status', Object.values(TransactionStatusEnum))
			.defaultTo('pending')
	})
}

export async function down(knex: Knex): Promise<void> {
	await knex.schema.dropTableIfExists('transactions')
	await knex.schema.dropTableIfExists('users')
}
