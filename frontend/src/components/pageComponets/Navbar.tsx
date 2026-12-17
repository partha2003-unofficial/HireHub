import { useLogout } from "@/hooks/user/useAuth.hook";
import { useAuthStore } from "@/store/Auth.store";
import { NavLink } from "react-router";

const links = {
    EMPLOYER: [["Dashboard", "/employer/dashboard"], ["Company", "/employer/company"], ["Jobs", "/employer/jobs"], ["Notifications", "/notifications"]],
    CANDIDATE: [["Find Jobs", "/jobs"], ["Applications", "/applications"], ["Saved", "/saved"], ["Profile", "/profile"], ["Notifications", "/notifications"]],
};

export default function Navbar() {
    const user = useAuthStore(state => state.user)
    const userlogout = useLogout()

    return (
        <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <a href="/" className="text-lg font-bold text-emerald-500">HireHub</a>
                <nav className="flex gap-1">
                    {
                        user &&
                        links[user?.role].map(([label, to]) => (
                            <NavLink
                                key={to}
                                to={to!}
                                end
                                className={({ isActive }) => `rounded-md px-3 py-1.5 text-sm ${isActive ? "bg-zinc-800 text-white" : "text-zinc-400 hover:text-white"}`}>
                                {label}
                            </NavLink>
                        ))
                    }
                </nav>
                <div className="flex items-center gap-3 text-sm">
                    <span className="rounded-full bg-zinc-800 px-3 py-1 capitalize">{user?.fullName.firstName}</span>
                    <button onClick={() => userlogout.mutate()} className="text-zinc-400 hover:text-white" disabled={userlogout.isPending}>
                        {userlogout.isPending ? "Logging out.." : "Logout"}
                    </button>
                </div>
            </div>
        </header>
    )
}