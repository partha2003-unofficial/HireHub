import type { Request, Response } from 'express'
import applicationModel from '../model/application.model.ts';
import { createApplicationValidation } from '../validators/application.validation.ts';
import { Types } from 'mongoose';
import jobModel from '../model/job.model.ts';

export async function applyForJob(request: Request, response: Response): Promise<Response> {
    try {
        /*edge cases handling */
        const jobId = request.params.jobid || null;
        if (jobId === null) { return response.status(400).json({ message: 'jobId did not given' }) }
        const { data, error } = createApplicationValidation.safeParse(request.body)
        if (error) { return response.status(400).json({ message: 'all required detailes are did not given' }) }
        if (!request.user?.id) { return response.status(400).json({ message: "user is did not given" }) }


        const appliedUser = await applicationModel.findOne({
            candidate: request.user?.id || null,
            job: jobId
        })
        if (appliedUser != null) {
            return response.status(400).json({
                message: "this user is already applyed this job",
                appliedUser: appliedUser
            })
        }

        const job = await jobModel.findById(jobId.toString())
        if (!job) { return response.status(400).json({ message: 'job is not found !' }) }
        if (job.status === 'CLOSED' ||
            job.applicationDeadline &&
            job.applicationDeadline?.getTime() <= Date.now()) {
            return response.status(400).json({
                message: 'you can not apply this job'
            })
        }

        /*execution */
        const applyedJob = await applicationModel.create({
            ...data,
            candidate: new Types.ObjectId(request.user?.id),
            job: new Types.ObjectId(jobId.toString()),
            status: 'APPLIED'
        })
        if (!applyedJob) { return response.status(400).json({ message: 'application in this job is did not happend' }) }

        return response.status(200).json({
            message: 'application is created',
            applicaitonDetailes: applyedJob
        })
    } catch (error) {
        return response.status(500).json({ message: 'internal server error' })
    }
}

export async function getCandidatesApplication(request: Request, response: Response): Promise<Response> {
    try {
        if (!request.user?.id) { return response.status(400).json({ message: 'req.user.id is not found' }) }
        const application = await applicationModel.findOne({
            candidate: request.user.id
        }).populate('job')
        if (application === null) { return response.status(400).json({ message: "application not founded !" }) }

        return response.status(200).json({
            message: 'application founded',
            applicationDetailes: application
        })

    } catch (error) {
        return response.status(500).json({ message: 'internal server error' })
    }
}

export async function getApplicationByApplicationId(request: Request, response: Response): Promise<Response> {
    try {
        const applicationId = request.params.applicationid;
        if (!applicationId) { return response.status(400).json({ message: "params is not defined" }) }
        if (!request.user?.id) { return response.status(400).json({ message: 'req.use.id is not founded' }) }

        const application = await applicationModel.findById(applicationId).populate('job');
        if (application === null) { return response.status(400).json({ message: 'application did not founded !' }) };

        return response.status(200).json({
            message: 'application founded ',
            applicationDetailes: application
        })

    } catch (error) {
        return response.status(500).json({ message: 'internal server error' })
    }
}

export async function applicationWithdraw(request: Request, response: Response): Promise<Response> {
    try {
        /*edge cases handle */
        const applicationId = request.params.applicationid;
        if (!applicationId) { return response.status(400).json({ message: "params is not defined" }) }
        if (!request.user?.id) { return response.status(400).json({ message: 'req.use.id is not founded' }) }

        const application = await applicationModel.findById(applicationId);
        if (application === null) { return response.status(400).json({ message: 'application did not founded !' }) };

        if (application.candidate._id.toString() !== request.user.id) {
            return response.status(400).json({ message: 'this candidate is not create this application' })
        }

        if (['UNDER_REVIEW', 'REJECTED', 'HIRED'].includes(application.status)) {
            return response.status(400).json({ message: 'you can not withdraw this application because it is UNDER_REVIEW,REJECTED,HIRED now' })
        }

        /*execution */
        application.status = 'WITHDRAWN';
        await application.save();

        return response.status(200).json({
            message: 'job withdraw successfully'
        })
    } catch (error) {
        return response.status(500).json({ message: 'internal server error' })
    }
}

export async function getEmployerApplicationStats(request: Request, response: Response): Promise<Response> {
    try {
        /*edge cases handle */
        const jobIds = await jobModel.find({ employer: request.user?.id! }).distinct('_id'); //Here, we want only the _id field from the matching jobs.

        const grouped = await applicationModel.aggregate([
            {
                $match: {
                    job: { $in: jobIds },
                    status: { $ne: 'WITHDRAWN' } //$ne means not equal.
                }
            },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                    /* 
                    Group all documents that have the same status together.
                    For example:
                    [
                        { status: 'APPLIED' },
                        { status: 'APPLIED' },
                        { status: 'SHORTLISTED' },
                        { status: 'APPLIED' },
                        { status: 'SHORTLISTED' }
                    ]

                    MongoDB groups them like this:
                    [
                        { _id: 'APPLIED', count: 3 },
                        { _id: 'SHORTLISTED', count: 2 }
                    ]
                    */
                }
            }
        ])

        //Converting aggregation results into an object
        const bystatus: Record<string, number> = {};
        /*
           This is a TypeScript utility type.
           It tells TypeScript what kind of keys and values the object can contain.
           Record<KeyType, ValueType>
        */
        for (const item of grouped) {
            bystatus[item._id] = item.count
        }
        const total = grouped.reduce((sum, index) => sum + index.count, 0)

        return response.status(200).json({
            total,
            bystatus
        })
    } catch (error) {
        return response.status(500).json({ message: 'internal server error' })
    }
}

export async function getWeeklyApplications(request: Request, response: Response): Promise<Response> {
    try {
        const timezone = 'Asia/Kolkata';
        const jobIds = await jobModel.find({ employer: request.user?.id! }).distinct('_id')

        const startTime = new Date();
        startTime.setDate(startTime.getDate() - 6);
        startTime.setHours(0, 0, 0, 0);

        const rawData = await applicationModel.aggregate([
            { $match: { job: { $in: jobIds }, createdAt: { $gte: startTime } } },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$createdAt", //The $ before createdAt tells MongoDB to read the value from the document's createdAt field.
                            timezone: timezone
                        }
                    },
                    count: { $sum: 1 }
                }
            }
        ])

        //create the value in key value pair using the Map() (like this: ["2026-12-12", 3], )

        /* 
          ** const count = new Map(rawData.map((r) => [r._id, r.count]));
          -> this is one more approch (using map) , but when you use the map then you use count.get(key) to get the value
        */
        const count: Record<string, number> = {};
        for (const item of rawData) {
            count[item._id] = item.count
        }
        const weekly = Array.from({ length: 7 }, (_, i) => {
            /*
            create a array thats length is 7 and 
             _ : represents the current element, which we don't need.
             i : represents the index.
             ** so the callback runs 7 times
            */
            const date = new Date(startTime);
            date.setDate(startTime.getDate() + i)

            const key = date.toLocaleDateString('en-CA', { timeZone: timezone })
            return {
                day: date.toLocaleDateString('en-US', { weekday: 'short', timeZone: timezone }),
                count: count[key] ?? 0
            }
        })

        return response.status(200).json({ weekly });

    } catch (error) {
        return response.status(500).json({
            message: "internal server error from weeklyapplication"
        })
    }
}

export async function getEmployerDashboardLists(request: Request, response: Response): Promise<Response> {
    try {

        // Your jobs: latest 5 with applicant counts
        const letestJobs = await jobModel
            .find({ employer: request.user?.id! })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('title status')

        const applicationCount = await applicationModel.aggregate([
            { $match: { job: { $in: letestJobs?.map((e) => e._id) }, status: { $ne: 'WITHDRAWN' } } },
            { $group: { _id: '$id', count: { $sum: 1 } } }
        ])

        const countMap: Record<string, number> = {};
        for (const count of applicationCount) countMap[count._id.toString()] = count.count;

        const jobs = letestJobs.map((j) => ({
            id: j._id,
            title: j.title,
            status: j.status,
            applications: countMap[j._id.toString()] ?? 0,
        }))

        // Recent applicants: latest 5 across all of this employer's jobs
        const getCreatedJobIDs = await jobModel.find({ employer: request.user?.id! }).distinct('_id');

        const getApplications = await applicationModel
            .find({ job: { $in: getCreatedJobIDs }, status: { $ne: "WITHDRAWN" } })
            .sort({ createdAt: -1 })
            .limit(5)
            .populate("candidate")
            .populate("job", "title")

        const recent = getApplications.map((a) => ({
            id: a._id,
            candidate: a.candidate?.fullName ?
                `${a.candidate?.fullName?.firstName} ${a.candidate?.fullName?.lastName}` :
                'unknown',
            job: a.job?.title ?? 'Deleted job',
            status: a.status ?? 'Deleted job'
        }))

        return response.status(200).json({ recent, jobs })

    } catch (error) {
        return response.status(500).json({ message: "internal server error" })
    }
}