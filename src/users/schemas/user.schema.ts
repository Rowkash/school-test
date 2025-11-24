import * as zod from 'zod'

export const User = zod.object({
	id: zod.number(),
	balance: zod.number().min(0)
})

export type TUser = zod.infer<typeof User>
