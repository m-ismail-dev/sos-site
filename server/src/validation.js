import { z } from 'zod';

export const validate = schema => (req, res, next) => (req.valid = { ...req.valid, ...schema.parse(req) }, next());

export const idSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().positive()
    })
})