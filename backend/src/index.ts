import express from "express";
import { connectWithDatabase } from './config/db.ts';
import userRouter from './routes/user.route.ts';
import companyRouter from './routes/company.route.ts';
import { authenticaitonUser } from './middleware/auth.middleware.ts';
import jobRouter from './routes/job.route.ts';
import candidateRouter from './routes/candidate.route.ts';
import { accessControlMiddleware } from './middleware/accessControl.middleware.ts';
import applicationRoute from './routes/application.route.ts';
import { env } from "./validators/env.validation.ts";

const application = express();

connectWithDatabase(env.MONGODB_URL)

application.use(express.urlencoded({ extended: true }));
application.use(express.json())
application.use(accessControlMiddleware)

application.use('/api/v1/user', userRouter)
application.use('/api/v1/company', authenticaitonUser, companyRouter)
application.use('/api/v1/job', authenticaitonUser, jobRouter)
application.use('/api/v1/candidate', authenticaitonUser, candidateRouter)
application.use('/api/v1/application', authenticaitonUser, applicationRoute)

application.listen(env.APPLICATION_PORT, () => console.log('server is running'));