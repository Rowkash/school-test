import 'dotenv/config'
import { Knex } from 'knex'

const knexfile: Knex.Config = {
	client: 'pg',
	connection: {
		host: process.env.POSTGRES_HOST,
		port: +process.env.POSTGRES_PORT,
		user: process.env.POSTGRES_USER,
		password: process.env.POSTGRES_PASSWORD,
		database: process.env.POSTGRES_DB
	},
	migrations: {
		extension: 'ts',
		directory: './src/database/migrations'
	},
	seeds: {
		extension: 'ts',
		directory: './src/database/seeds'
	}
}

export default knexfile
