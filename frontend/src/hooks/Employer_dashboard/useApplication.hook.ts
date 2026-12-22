import { api } from "@/lib/api.lib";
import { useQuery } from "@tanstack/react-query";

/* types */
type WeeklyApplicationResponse = {
    weekly: {
        day: string;
        count: number;
    }[];
}

type JobStatusResponseType = {
    total: number,
    bystatus: Record<string, number>
}

type DashboardListsResponse = {
    recent: { id: string; candidate: string; job: string; status: string }[];
    jobs: { id: string; title: string; status: string; applicants: number }[];
};

/* fetching function */
async function fetchCurrentJobsStatus(): Promise<JobStatusResponseType> {
    try {
        const { data } = await api.get<JobStatusResponseType>('application/employer/stats')
        return data;
    } catch (error) {
        throw error;
    }
}

async function fatchWeeklyApplications(): Promise<WeeklyApplicationResponse> {
    try {
        const { data } = await api.get<WeeklyApplicationResponse>('/application/employer/getWeeklyApplications')
        return data;
    } catch (error) {
        throw error
    }
}

async function fatchDashboardList(): Promise<DashboardListsResponse> {
    try {
        const { data } = await api.get<DashboardListsResponse>('/application/employer/dashboardlists')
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

export function useDashboardLists() {
    const { data, isPending, refetch, error } = useQuery({
        queryKey: ['recentApplication'],
        queryFn: fatchDashboardList,
        retry: false,
        refetchOnWindowFocus: false
    })

    return {
        DashboardListsData: data,
        DashboardListsDataPending: isPending,
        DashboardListsDataRefetch: refetch,
        DashboardListsDataError: error
    }
}