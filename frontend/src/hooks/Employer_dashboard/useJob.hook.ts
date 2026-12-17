import { api } from "@/lib/api.lib";
import { useQuery } from "@tanstack/react-query";

type JobStatusResponseType = {
    total: string,
    bystatus: Record<string, number>
}

type jobResponseType = {
    jobs: [],
    message: string
}

async function fatchCurrentJobs(): Promise<jobResponseType> {
    try {
        const { data } = await api.get<jobResponseType>('job/jobs')
        return data;
    } catch (error) {
        throw error
    }
}

async function fetchCurrentJobsStatus(): Promise<JobStatusResponseType> {
    try {
        const { data } = await api.get<JobStatusResponseType>('application/employer/stats')
        return data;
    } catch (error) {
        throw error;
    }
}

export function useGetJobs() {
    const { data, error, isPending, refetch } = useQuery({
        queryKey: ["jobs"],
        queryFn: fatchCurrentJobs,
        retry: false,
        refetchOnWindowFocus: false
    })
    return { jobError: error, jobData: data, jobDataRefresh: refetch, jobDataIsPending: isPending }
}

export function useGetJobsStatus() {
    const { data, error, isPending, refetch } = useQuery({
        queryKey: ['jobsStatus'],
        queryFn: fetchCurrentJobsStatus,
        retry: false,
        refetchOnWindowFocus: false
    })
    return { error, data, refetch, isPending }
}