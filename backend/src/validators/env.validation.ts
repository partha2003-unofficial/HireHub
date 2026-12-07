import { z } from 'zod';
import envConfig from 'dotenv'
envConfig.config()

const envValidation = z.object({
    MONGODB_URL: z.string(),
    APPLICATION_PORT: z.string(),
    JWT_SECRET: z.string()
})

export const env = envValidation.parse(process.env)