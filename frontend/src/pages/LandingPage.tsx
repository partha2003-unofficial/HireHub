import Footer from "@/components/pageComponets/Footer";
import Navbar from "@/components/pageComponets/Navbar";
import { Badge, Card } from "@/components/pageComponets/Ui.component";
import { useSession } from "@/hooks/useSession.hook";
import { useAuthStore } from "@/store/Auth.store";
import { Link } from "react-router";

const features = [
    ["Smart job search", "Filter by keyword, location, job type and salary to find the right role fast.", 'ri-search-fill'],
    ["Application tracking", "Follow every application from Applied to Hired in one place.", "ri-route-line"],
    ["Saved jobs", "Bookmark roles you like and come back to them later.", "ri-heart-add-fill"],
    ["Email notifications", "Get confirmations and status updates straight to your inbox.", "ri-mail-unread-fill"],
    ["Company profiles", "Employers showcase their company and attract better candidates.", "ri-building-fill"],
    ["Status pipeline", "Move applicants through review, shortlist and hire with a clear flow.", "ri-list-view"],
];

const employerSteps = ["Create your company profile", "Post and manage jobs", "Review applicants", "Update status and hire"];
const candidateSteps = ["Build your profile and upload a resume", "Search and filter jobs", "Apply and save favorites", "Track your application status"];
const stages = ["Applied", "Reviewed", "Shortlisted", "Hired", "Rejected"];

const quickActions = {
    CANDIDATE: [
        ["Find jobs", "Search and filter open roles", "/jobs"],
        ["My applications", "Track your application status", "/applications"],
        ["Saved jobs", "Roles you bookmarked", "/saved"],
        ["My profile", "Update your details and resume", "/profile"],
    ],
    EMPLOYER: [
        ["Dashboard", "Overview of your hiring", "/employer"],
        ["Manage jobs", "Post, edit and close jobs", "/employer/jobs"],
        ["Company profile", "Keep your company up to date", "/employer/company"],
        ["Notifications", "Latest application activity", "/notifications"],
    ]
} as const;

const Steps = ({ title, steps, accent }: { title: string; steps: string[]; accent: string }) => (
    <Card className="h-full">
        <h3 className={`mb-4 text-lg font-semibold ${accent}`}>{title}</h3>
        <ol className="space-y-3">
            {steps.map((s, i) => (
                <li key={s} className="flex items-center gap-3 text-sm">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs font-medium text-white">{i + 1}</span>
                    {s}
                </li>
            ))}
        </ol>
    </Card>
);

function PublicHeader() {
    return (
        <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <span className="text-lg font-bold text-emerald-500">HireHub</span>
                <nav className="hidden gap-6 text-sm text-zinc-400 md:flex">
                    <a href="#features" className="hover:text-white">Features</a>
                    <a href="#how" className="hover:text-white">How it works</a>
                    <a href="#pipeline" className="hover:text-white">Pipeline</a>
                </nav>
                <div className="flex items-center gap-2 text-sm">
                    <Link to="/login" className="rounded-lg px-4 py-2 text-zinc-300 hover:text-white">Login</Link>
                    <Link to="/register" className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-500">Sign up</Link>
                </div>
            </div>
        </header>
    );
}

function GuestHero() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-20 text-center md:py-28">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">Hiring made simple</span>
            <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
                Find the right job. <span className="text-emerald-500">Hire the right people.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-zinc-400">One platform for employers to post jobs and manage applicants, and for candidates to search, apply and track every application.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/login" className="w-full rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-500 sm:w-auto">I'm looking for a job</Link>
                <Link to="/login" className="w-full rounded-lg border border-zinc-700 px-6 py-3 font-medium hover:bg-zinc-800 sm:w-auto">I'm hiring</Link>
            </div>
            <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
                {[["2,400+", "Open jobs"], ["800+", "Companies"], ["15k+", "Candidates"], ["3,100+", "Hires"]].map(([n, l]) => (
                    <div key={l} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
                        <p className="text-2xl font-semibold text-white">{n}</p><p className="text-xs text-zinc-500">{l}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

function MemberHero({ name, role }: { name: string; role: "EMPLOYER" | "CANDIDATE" }) {
    return (
        <section className="mx-auto max-w-6xl px-4 py-14">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium capitalize text-emerald-400">{role}</span>
            <h1 className="mt-4 text-3xl font-bold text-white md:text-4xl">Welcome back, {name}</h1>
            <p className="mt-2 text-zinc-400">
                {role === "CANDIDATE" ? "Pick up where you left off and find your next role." : "Manage your jobs and keep your hiring moving."}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {quickActions[role].map(([t, d, to]) => (
                    <Link key={t} to={to}>
                        <Card className="h-full transition hover:border-emerald-500/50 hover:bg-zinc-800/60">
                            <h3 className="font-medium text-white">{t}</h3>
                            <p className="mt-1 text-sm text-zinc-400">{d}</p>
                            <span className="mt-4 inline-block text-sm text-emerald-500">Open →</span>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>
    );
}

export default function LandingPage() {
    const { isPending, user } = useSession();

    if (isPending) { return <p className="text-zinc-400">Checking session...</p> }
    // const user = useAuthStore(state => state.user)

    return (
        <div className="min-h-screen">
            {user ? <Navbar /> : <PublicHeader />}

            {user ? <MemberHero name={user.fullName.firstName} role={user.role} /> : <GuestHero />}

            <section id="features" className="mx-auto max-w-6xl px-4 py-16">
                <h2 className="text-center text-2xl font-semibold text-white md:text-3xl">{user ? "What you can do" : "Everything you need"}</h2>
                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map(([t, d, icon]) => (
                        <Card key={t}>
                            {
                                icon && (
                                    <i className={icon} />
                                )}
                            <h3 className="font-medium text-white">{t}</h3>
                            <p className="mt-1 text-sm text-zinc-400">{d}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {user ? (
                <section className="mx-auto max-w-6xl px-4 py-16">
                    <Steps
                        title={user.role === "EMPLOYER" ? "Your hiring flow" : "Your job search flow"}
                        steps={user.role === "EMPLOYER" ? employerSteps : candidateSteps}
                        accent={user.role === "EMPLOYER" ? "text-amber-400" : "text-emerald-400"}
                    />
                </section>
            ) : (
                <section id="how" className="mx-auto max-w-6xl px-4 py-16">
                    <h2 className="text-center text-2xl font-semibold text-white md:text-3xl">How it works</h2>
                    <div className="mt-10 grid gap-4 md:grid-cols-2">
                        <Steps title="For employers" steps={employerSteps} accent="text-amber-400" />
                        <Steps title="For candidates" steps={candidateSteps} accent="text-emerald-400" />
                    </div>
                </section>
            )}

            <section id="pipeline" className="mx-auto max-w-6xl px-4 py-16">
                <h2 className="text-center text-2xl font-semibold text-white md:text-3xl">A clear application pipeline</h2>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    {stages.map((s, i) => (
                        <div key={s} className="flex items-center gap-3">
                            <Badge text={s} />
                            {i < stages.length - 1 && <span className="text-zinc-600">→</span>}
                        </div>
                    ))}
                </div>
            </section>

            {!user && (
                <section className="mx-auto max-w-6xl px-4 py-16">
                    <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-10 text-center">
                        <h2 className="text-2xl font-semibold text-white md:text-3xl">Ready to get started?</h2>
                        <p className="mt-2 text-sm text-zinc-400">Create a free account as a candidate or an employer.</p>
                        <div className="mt-6 flex justify-center gap-3">
                            <Link to="/register" className="rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-500">Create account</Link>
                            <Link to="/login" className="rounded-lg border border-zinc-700 px-6 py-3 font-medium hover:bg-zinc-800">Login</Link>
                        </div>
                    </div>
                </section>
            )}

            <Footer />
        </div>
    );
}