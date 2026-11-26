import z from 'zod';

const envValidation = z.object({
    MONGODB_URL: z.string(),
    APPLICATION_PORT: z.number(),
    JWT_SECRET: z.string()
})

export const env = envValidation.parse(process.env)