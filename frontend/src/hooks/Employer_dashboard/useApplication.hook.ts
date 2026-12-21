import { api } from "@/lib/api.lib";
import { useQuery } from "@tanstack/react-query";

/* types */
type WeeklyApplication = {
    day: string;
    count: number;
}

type WeeklyApplicationsResponse = {
    weekly: WeeklyApplication[];
}

type JobStatusResponseType = {
    total: string,
    bystatus: Record<string, number>
}

type recentApplicationsResponse = {
    id: string;
    candidate: string;
    job: string;
    status: string;
}

/* fetching function */
async function fetchCurrentJobsStatus(): Promise<JobStatusResponseType> {
    try {
        const { data } = await api.get<JobStatusResponseType>('application/employer/stats')
        return data;
    } catch (error) {
        throw error;
    }
}

async function fatchWeeklyApplications(): Promise<WeeklyApplicationsResponse> {
    try {
        const { data } = await api.get<WeeklyApplicationsResponse>('/application/employer/getWeeklyApplications')
        return data;
    } catch (error) {
        throw error
    }
}

async function fatchRecentApplications(): Promise<{ recent: recentApplicationsResponse[] }> {
    try {
        const { data } = await api.get<{ recent: recentApplicationsResponse[] }>('/application/employer/getResentApplicants')
        return data;
    } catch (error) {
        throw error
    }
}

/* Queries */

export function useGetJobsStatus() {
    const { data, error, isPending, refetch } = useQuery({
        queryKey: ['jobsStatus'],
        queryFn: fetchCurrentJobsStatus,
        retry: false,
        refetchOnWindowFocus: false
    })
    return { error, data, refetch, isPending }
}

export function useWeeklyApplication() {
    const { data, isPending, refetch, error } = useQuery({
        queryKey: ['weeklyApplications'],
        queryFn: fatchWeeklyApplications,
        retry: false,
        refetchOnWindowFocus: false
    })

    return {
        weeklyData: data,
        weeklyDataPending: isPending,
        weeklyDataRefetch: refetch,
        weeklyDataError: error
    }
}

export function useRecentApplications() {
    const { data, isPending, refetch, error } = useQuery({
        queryKey: ['recentApplication'],
        queryFn: fatchRecentApplications,
        retry: false,
        refetchOnWindowFocus: false
    })

    return {
        recentApplicationData: data,
        recentApplicationDataPending: isPending,
        recentApplicationDataRefetch: refetch,
        recentApplicationDataError: error
    }
}