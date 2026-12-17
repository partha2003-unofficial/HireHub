import { Outlet } from "react-router";
import Navbar from "./pageComponets/Navbar.tsx";
import Footer from "./pageComponets/Footer.tsx";
import { useSession } from "@/hooks/session/useSession.hook.ts";
import { PageLoaderAnimation } from "./pageComponets/PageLoaderAnimation.tsx";


export default function Layout() {
    const { isPending } = useSession();

    if (isPending) { return <PageLoaderAnimation /> }
    return (
        <>
            <Navbar />
            <main className="mx-auto max-w-6xl px-4 py-8">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}