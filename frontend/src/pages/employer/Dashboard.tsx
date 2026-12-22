import { PageLoaderAnimation } from "@/components/pageComponets/PageLoaderAnimation";
import { Badge, Button, Card, PageTitle, Progress, StatCard } from "@/components/pageComponets/Ui.component";
import { useDashboardLists, useGetJobsStatus, useWeeklyApplication } from "@/hooks/Employer_dashboard/useApplication.hook";
import { useGetJobs } from "@/hooks/Employer_dashboard/useJob.hook";
import { useEffect } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";

export default function Dashboard() {

    const { error, data, isPending } = useGetJobsStatus();
    const { jobData, jobDataIsPending, jobError } = useGetJobs();
    const { weeklyData, weeklyDataPending, weeklyDataError } = useWeeklyApplication();
    const { DashboardListsData, DashboardListsDataError, DashboardListsDataPending } = useDashboardLists();

    //hiring funnel
    const by = data?.bystatus ?? {};
    const total = data?.total ?? 0;

    const reviewed = (by.UNDER_REVIEW ?? 0) + (by.SHORTLISTED ?? 0) + (by.INTERVIEW ?? 0) + (by.HIRED ?? 0);
    const shortlisted = (by.SHORTLISTED ?? 0) + (by.INTERVIEW ?? 0) + (by.HIRED ?? 0);
    const hired = by.HIRED ?? 0;

    const percentageOfAllApplications = (n: number) => (
        total === 0 ? 0 : Math.round((n / total) * 100)
    )

    const funnel: [string, number, string][] = [
        ["Applied", total === 0 ? 0 : 100, "bg-blue-500"],
        ["Reviewed", percentageOfAllApplications(reviewed), "bg-amber-500"],
        ["Shortlisted", percentageOfAllApplications(shortlisted), "bg-purple-500"],
        ["Hired", percentageOfAllApplications(hired), "bg-emerald-500"],
    ];

    //fetching weekly application 
    const weeklydata = weeklyData?.weekly ?? [];
    const maxWeeklyData = Math.max(...weeklydata.map((w) => w.count), 1) //for hight pixal calculataion

    //errors and pending 
    const errorMessage =
        error?.message ||
        jobError?.message ||
        weeklyDataError?.message ||
        DashboardListsDataError?.message;

    const ispending =
        isPending ||
        jobDataIsPending ||
        weeklyDataPending ||
        DashboardListsDataPending;

    useEffect(() => {
        if (errorMessage) toast.error(errorMessage);
    }, [errorMessage]);

    if (ispending) return <PageLoaderAnimation />

    return (
        <>
            <PageTitle
                title="Employer Dashboard" sub="Acme Inc · overview of your hiring"
                action={<Link to="/employer/jobs"><Button>+ Post job</Button></Link>}
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    label="Open jobs"
                    value={jobData?.jobs.length ?? 0}
                />
                <StatCard
                    label="Applications"
                    value={data?.total ?? 0}
                />
                <StatCard
                    label="Shortlisted"
                    value={data?.bystatus.SHORTLISTED ?? 0}
                />
                <StatCard
                    label="Hired"
                    value={data?.bystatus.HIRED ?? 0}
                />
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <h3 className="mb-4 font-medium text-white">Applications this week</h3>
                    <div className="flex h-44 items-end gap-3">
                        {weeklydata.map((w) => (
                            <div key={w.day} className="flex flex-1 flex-col items-center gap-2">
                                <span className="text-xs text-zinc-400">{w.count}</span>
                                <div
                                    className="w-full rounded-t-md bg-emerald-500/80 hover:bg-emerald-400"
                                    style={{ height: `${(w.count / maxWeeklyData) * 100}px` }}
                                />
                                <span className="text-xs text-zinc-500">{w.day}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <h3 className="mb-4 font-medium text-white">Hiring funnel</h3>
                    <div className="space-y-4">
                        {total === 0 ? (
                            <div className="py-6 text-center text-zinc-500">
                                No applications yet
                            </div>
                        ) :
                            funnel.map(([l, v, c]) => (
                                <div key={l}>
                                    <div className="mb-1 flex justify-between text-sm">
                                        <span>{l}</span>
                                        <span className="text-zinc-400">{v}%</span>
                                    </div>
                                    <Progress value={v} color={c} />
                                </div>
                            ))
                        }
                    </div>
                </Card>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="font-medium text-white">Recent applicants</h3>
                        <Link to="/employer/jobs" className="text-sm text-emerald-500">View all</Link>
                    </div>
                    <table className="w-full text-sm">
                        <thead className="text-left text-xs text-zinc-500">
                            <tr>
                                <th className="pb-2">Candidate</th>
                                <th className="pb-2">Job</th>
                                <th className="pb-2">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {DashboardListsData?.recent.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="py-6 text-center text-zinc-500">
                                        No applications yet
                                    </td>
                                </tr>
                            )}
                            {DashboardListsData?.recent.map((a) => (
                                <tr key={a.id} className="border-t border-zinc-800">
                                    <td className="py-3 text-white">{a.candidate}</td>
                                    <td className="py-3 text-zinc-400">{a.job}</td>
                                    <td className="py-3"><Badge text={a.status.replace(/_/g, ' ')} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>

                <Card>
                    <h3 className="mb-3 font-medium text-white">Your jobs</h3>
                    <div className="space-y-3">
                        {DashboardListsData?.jobs.length === 0 && (
                            <div className="py-6 text-center text-zinc-500">
                                No jobs yet
                            </div>
                        )}
                        {DashboardListsData?.jobs.map(({ title, status, applicants }) => (
                            <div key={title} className="flex items-center justify-between rounded-lg bg-zinc-950 p-3">
                                <div>
                                    <p className="text-sm text-white">{title}</p>
                                    <p className="text-xs text-zinc-500">{applicants} applicants</p>
                                </div>
                                <Badge text={String(status)} />
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </>
    );
}