import { PageLoaderAnimation } from "@/components/pageComponets/PageLoaderAnimation";
import { Badge, Button, Card, PageTitle, Progress, StatCard } from "@/components/pageComponets/Ui.component";
import { useGetJobs, useGetJobsStatus } from "@/hooks/Employer_dashboard/useJob.hook";
import { Link } from "react-router";
import { toast } from "react-toastify";

const weekly = [32, 45, 28, 60, 52, 38, 70];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const funnel: [string, number, string][] = [
    ["Applied", 100, "bg-blue-500"], ["Reviewed", 68, "bg-amber-500"],
    ["Shortlisted", 32, "bg-purple-500"], ["Hired", 9, "bg-emerald-500"],
];
const recent = [["Aman Roy", "Frontend Developer", "Applied"], ["Riya Das", "Backend Engineer", "Reviewed"], ["Sana Khan", "UI Designer", "Shortlisted"], ["Dev Mehta", "Frontend Developer", "Hired"]];
const jobs = [["Frontend Developer", 42, "Open"], ["Backend Engineer", 31, "Open"], ["UI Designer", 18, "Closed"]];

export default function Dashboard() {

    const { error, data, isPending } = useGetJobsStatus();
    const { jobData, jobDataIsPending } = useGetJobs();

    if (error) toast.error(error.message);
    if (isPending || jobDataIsPending) { return <PageLoaderAnimation /> }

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
                    trend="2 this month"
                />
                <StatCard
                    label="Applications"
                    value={data?.total ?? 0}
                    trend="12% vs last week"
                />
                <StatCard
                    label="Shortlisted"
                    value={data?.bystatus.SHORTLISTED ?? 0}
                    trend="3 new"
                />
                <StatCard
                    label="Hired"
                    value={data?.bystatus.HIRED ?? 0}
                    trend="1 fewer"
                    up={false}
                />
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <h3 className="mb-4 font-medium text-white">Applications this week</h3>
                    <div className="flex h-44 items-end gap-3">
                        {weekly.map((v, i) => (
                            <div key={i} className="flex flex-1 flex-col items-center gap-2">
                                <div className="w-full rounded-t-md bg-emerald-500/80 hover:bg-emerald-400" style={{ height: `${v * 2}px` }} />
                                <span className="text-xs text-zinc-500">{days[i]}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <h3 className="mb-4 font-medium text-white">Hiring funnel</h3>
                    <div className="space-y-4">
                        {funnel.map(([l, v, c]) => (
                            <div key={l}>
                                <div className="mb-1 flex justify-between text-sm">
                                    <span>{l}</span>
                                    <span className="text-zinc-400">{v}%</span>
                                </div>
                                <Progress value={v} color={c} />
                            </div>
                        ))}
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
                        <thead className="text-left text-xs text-zinc-500"><tr>
                            <th className="pb-2">Candidate</th>
                            <th className="pb-2">Job</th>
                            <th className="pb-2">Status</th></tr>
                        </thead>
                        <tbody>
                            {recent.map(([n, j, s]) => (
                                <tr key={n} className="border-t border-zinc-800">
                                    <td className="py-3 text-white">{n}</td>
                                    <td className="py-3 text-zinc-400">{j}</td>
                                    <td className="py-3"><Badge text={s!} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>

                <Card>
                    <h3 className="mb-3 font-medium text-white">Your jobs</h3>
                    <div className="space-y-3">
                        {jobs.map(([t, n, s]) => (
                            <div key={t} className="flex items-center justify-between rounded-lg bg-zinc-950 p-3">
                                <div>
                                    <p className="text-sm text-white">{t}</p>
                                    <p className="text-xs text-zinc-500">{n} applicants</p>
                                </div>
                                <Badge text={String(s)} />
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </>
    );
}