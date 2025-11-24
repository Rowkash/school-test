import { ZodError } from 'zod'
import { HttpError } from './http-error.class'
import { FastifyReply, FastifyRequest } from 'fastify'

export class ExceptionFilter {
	catch(error: Error | HttpError, req: FastifyRequest, reply: FastifyReply) {
		if (error instanceof ZodError) {
			return reply.status(400).send(error.flatten().fieldErrors)
		}
		if (error instanceof HttpError) {
			reply.status(error.statusCode).send({ error: error.message })
		} else {
			console.error(error)
			reply.status(500).send({ error: 'Internal Server Error' })
		}
	}
}

export const exceptionFilter = new ExceptionFilter()
