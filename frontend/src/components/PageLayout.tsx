import { Outlet } from "react-router";
import Navbar from "./pageComponets/Navbar.tsx";
import Footer from "./pageComponets/Footer.tsx";


export default function Layout() {
    return (
        <>
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8">
                <Outlet />
            </main>
            <Footer/>
        </>
    );
}