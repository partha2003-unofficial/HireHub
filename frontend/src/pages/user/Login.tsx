import { Button, Card, Input } from "@/components/Ui.component";
import { Link } from "react-router";

export default function Login() {

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-sm space-y-4">
                <h1 className="text-xl font-semibold text-white">Welcome back</h1>
                <form className="space-y-3" onSubmit={handleSubmit}>
                    <Input label="Email" type="email" placeholder="example@email.com" />
                    <Input label="Password" type="password" placeholder="••••••••" />
                    <Button className="w-full">login</Button>
                </form>
                <p className="text-center text-sm text-zinc-500">No account? <Link to="/register" className="text-emerald-500">Register</Link></p>
            </Card>
        </div>
    );
}