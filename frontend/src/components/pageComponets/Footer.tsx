import { Phone, Mail, LogIn, Eye } from "lucide-react";
import { Link } from "react-router";

const pageLinks = [
    ["Features", "/#features"],
    ["How it works", "/#how"],
    ["Application pipeline", "/#pipeline"],
    ["Find jobs", "/jobs"],
    ["For employers", "/register"],
    ["Privacy policy (PDF)", "#"],
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden bg-[#07170d] text-amber-50">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-10 pt-14 md:grid-cols-[1.4fr_1fr_1fr]">
                {/* brand */}
                <div>
                    <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-lg font-bold text-[#7a2f00]">JB</div>
                        <div>
                            <p className="text-2xl font-bold text-white">HIREHUB</p>
                            <p className="text-sm text-amber-100/70">Recruitment and hiring platform</p>
                        </div>
                    </div>
                    <p className="mt-5 max-w-sm text-amber-100/60">
                        Floor 3, Tech Park, Sector V, Salt Lake, Kolkata 700091
                    </p>
                </div>

                {/* links */}
                <div>
                    <h4 className="mb-4 text-lg font-semibold text-white">On this page</h4>
                    <ul className="space-y-3">
                        {pageLinks.map(([label, to]) => (
                            <li key={label}>
                                <a href={to} className="text-amber-100/90 transition hover:text-amber-300">{label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* contact */}
                <div>
                    <h4 className="mb-4 text-lg font-semibold text-white">Contact</h4>
                    <ul className="space-y-3">
                        <li className="flex items-center gap-3"><Phone size={18} className="text-amber-400" />+91 8348586878</li>
                        <li className="flex items-center gap-3"><Mail size={18} className="text-amber-400" />partha.dev@gmail.com</li>
                        <li>
                            <Link to="/login" className="flex items-center gap-3 transition hover:text-amber-300">
                                <LogIn size={18} className="text-amber-400" /> login
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

            {/* outlined watermark */}
            <div aria-hidden className="pointer-events-none mb-[-2vw] select-none text-center font-black uppercase leading-none tracking-tight text-transparent"
                style={{ fontSize: "clamp(64px, 17vw, 260px)", WebkitTextStroke: "1px rgba(251, 146, 60, 0.22)" }}>
                HireHub
            </div>

            {/* bottom bar */}
            <div className="relative">
                <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-6 text-sm text-amber-100/70 md:flex-row md:justify-between">
                    <p>© 2026 JobBoard, All rights reserved</p>
                    
                    <a href="#" className="hover:text-amber-300">jobboard.com</a>
                </div>
            </div>
        </footer>
    );
}