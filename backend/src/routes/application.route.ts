import { Router } from 'express'
import { candidateAuthenticationMiddleware } from '../middleware/candidate.middleware.ts'
import {
    applicationWithdraw, applyForJob,
    getApplicationByApplicationId,
    getCandidatesApplication,
    getEmployerApplicationStats,
    getEmployerDashboardLists,
    getWeeklyApplications
} from '../controller/application.controller.ts'
import { employerAuthenticationMiddleware } from '../middleware/employer.middleware.ts'

const applicationRoute = Router()

applicationRoute.get('/candidates/applications', candidateAuthenticationMiddleware, getCandidatesApplication)

// employer(dashboard)
applicationRoute.get('/employer/stats', employerAuthenticationMiddleware, getEmployerApplicationStats)
applicationRoute.get('/employer/getWeeklyApplications', employerAuthenticationMiddleware, getWeeklyApplications)
applicationRoute.get('/employer/dashboardlists', employerAuthenticationMiddleware, getEmployerDashboardLists)

applicationRoute.get('/:applicationid', getApplicationByApplicationId)
applicationRoute.patch('/:applicationid/withdraw', candidateAuthenticationMiddleware, applicationWithdraw)
applicationRoute.post('/:jobid/apply', candidateAuthenticationMiddleware, applyForJob)

export default applicationRoute;