import { Button, Card, Input } from "@/components/pageComponets/Ui.component";
import { useSignin } from "@/hooks/user/useAuth.hook";
import { Link } from "react-router";

export default function Login() {
    const signin = useSignin();

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        signin.mutate(new FormData(event.currentTarget));
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-sm space-y-4">
                <h1 className="text-xl font-semibold text-white">Welcome back</h1>

                <form className="space-y-3" onSubmit={handleSubmit}>
                    <Input label="email" type="email" name="email" placeholder="example@email.com" />
                    <Input label="Password" type="password" name="password" placeholder="••••••••" />
                    <Button className="w-full" type="submit" disabled={signin.isPending} >
                        {signin.isPending ? 'Logging in...' : 'Login'}
                    </Button>
                </form>

                <p className="text-center text-sm text-zinc-500">No account? <Link to="/register" className="text-emerald-500">Register</Link></p>
            </Card>
        </div>
    );
}