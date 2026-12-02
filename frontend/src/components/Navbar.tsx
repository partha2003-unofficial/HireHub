import { useAuthStore } from "@/store/Auth.store";
import { NavLink } from "react-router";

const links = {
    EMPLOYER: [["Dashboard", "/employer"], ["Company", "/employer/company"], ["Jobs", "/employer/jobs"], ["Notifications", "/notifications"]],
    CANDIDATE: [["Find Jobs", "/jobs"], ["Applications", "/applications"], ["Saved", "/saved"], ["Profile", "/profile"], ["Notifications", "/notifications"]],
};

export default function Navbar() {
    const user = useAuthStore(state => state.user)

    function logout() {

    }

    return (
        <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
            <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
                <span className="text-lg font-bold text-emerald-500">JobBoard</span>
                <nav className="flex gap-1">
                    {
                        user && user.role != 'GUEST' &&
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
                    {user?.role == 'GUEST' && <span>GUEST</span>}


                </nav>
                <div className="flex items-center gap-3 text-sm">
                    <span className="rounded-full bg-zinc-800 px-3 py-1 capitalize">{user?.role}</span>
                    <button onClick={() => logout} className="text-zinc-400 hover:text-white">Logout</button>
                </div>
            </div>
        </header>
    )
}