import type { ReactNode, InputHTMLAttributes } from "react";

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
    <div className={`rounded-xl border border-zinc-800 bg-zinc-900 p-5 ${className}`}>
        {children}
    </div>
);
export const PageTitle = ({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) => (
    <div className="mb-6 flex items-end justify-between">
        <div><h1 className="text-2xl font-semibold text-white">{title}</h1>
            {sub && <p className="text-sm text-zinc-400">{sub}</p>}
        </div>
        {action}
    </div>
);
export const Input = ({ label, ...p }: { label: string } & InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block text-sm">
        <span className="mb-1 block text-zinc-400">{label}</span>
        <input {...p} className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-white outline-none focus:border-emerald-500" />
    </label>
);
export const Button = ({ children, variant = "primary", className = "", type, disabled }:
    {
        children: ReactNode;
        variant?: "primary" | "ghost" | "danger";
        className?: string;
        type?: "submit" | "reset" | "button";
        disabled?: boolean
    }) => {
    const v = { primary: "bg-emerald-600 hover:bg-emerald-500 text-white", ghost: "border border-zinc-700 hover:bg-zinc-800", danger: "bg-red-600/90 hover:bg-red-500 text-white" }[variant];

    return <button
        type={type}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${v} ${className}`}
        disabled={disabled}
    >
        {children}
    </button>;
};
const colors: Record<string, string> = {
    Applied: "bg-blue-500/15 text-blue-400",
    Reviewed: "bg-amber-500/15 text-amber-400",
    Shortlisted: "bg-purple-500/15 text-purple-400",
    Hired: "bg-emerald-500/15 text-emerald-400",
    Rejected: "bg-red-500/15 text-red-400",
    Withdrawn: "bg-zinc-500/15 text-zinc-400",
    Open: "bg-emerald-500/15 text-emerald-400",
    Closed: "bg-zinc-500/15 text-zinc-400",
};
export const Badge = ({ text }: { text: string }) => (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[text] ?? colors.Closed}`}>
        {text}
    </span>
);
export const JobCard = ({ title = "Frontend Developer", company = "Acme Inc", meta = "Remote · Full-time · ₹8–12 LPA", action }: { title?: string; company?: string; meta?: string; action?: ReactNode }) => (
    <Card className="flex items-center justify-between">
        <div>
            <h3 className="font-medium text-white">{title}</h3>
            <p className="text-sm text-zinc-400">{company}</p>
            <p className="mt-1 text-xs text-zinc-500">{meta}</p>
        </div>
        {action}
    </Card>
);
export const StatCard = ({ label, value, trend, up = true }: { label: string; value: string | number; trend?: string; up?: boolean }) => (
    <Card>
        <p className="text-sm text-zinc-400">{label}</p>
        <p className="mt-1 text-3xl font-semibold text-white">{value}</p>
        {trend && <p className={`mt-1 text-xs ${up ? "text-emerald-400" : "text-red-400"}`}>{up ? "▲" : "▼"} {trend}</p>}
    </Card>
);
export const Progress = ({ value, color = "bg-emerald-500" }: { value: number; color?: string }) => (
    <div className="h-2 w-full rounded-full bg-zinc-800"><div className={`h-2 rounded-full ${color}`} style={{ width: `${value}%` }} /></div>
);