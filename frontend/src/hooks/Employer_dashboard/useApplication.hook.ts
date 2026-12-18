import { api } from "@/lib/api.lib";
import { useQuery } from "@tanstack/react-query";

type WeeklyApplication = {
    day: string;
    count: number;
};

type WeeklyApplicationsResponse = {
    weekly: WeeklyApplication[];
};

async function fatchWeeklyApplications(): Promise<WeeklyApplicationsResponse> {
    try {
        const { data } = await api.get<WeeklyApplicationsResponse>('/application/employer/getWeeklyApplications')
        return data;
    } catch (error) {
        throw error
    }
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