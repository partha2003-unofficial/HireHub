import { Button, Card, Input } from "@/components/pageComponets/Ui.component";
import { useSignup } from "@/hooks/user/useAuth.hook";
import { Link } from "react-router";


export default function Register() {
    const signup = useSignup()

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {

        e.preventDefault();
        const formdata = new FormData(e.currentTarget)
        const data = Object.fromEntries(formdata.entries())

        const cardStracture = {
            fullName: {
                firstName: data.firstName,
                lastName: (data.lastName ?? '') || undefined
            },
            email: data.email,
            password: data.password,
            role: data.role
        }

        signup.mutate(cardStracture)
    }

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <Card className="w-full max-w-sm space-y-4">
                <h1 className="text-xl font-semibold text-white">Create account</h1>
                <form className="space-y-3" onSubmit={handleSubmit} >

                    <Input label="First name" name="firstName" />
                    <Input label="Last Name" name="lastName" />
                    <Input label="Email" type="email" name="email" />
                    <Input label="Password" type="password" name="password" />

                    <div className="relative w-full">
                        <select
                            name="role"
                            defaultValue="CANDIDATE"
                            className="w-full cursor-pointer rounded-lg border-2 border-indigo-500/60 bg-zinc-900 px-4 py-3 pr-10 font-medium text-white shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:border-indigo-400 hover:bg-zinc-800 focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                        >
                            <option value="CANDIDATE" className="bg-zinc-900 text-white">
                                CANDIDATE
                            </option>
                            <option value="EMPLOYER" className="bg-zinc-900 text-white">
                                EMPLOYER
                            </option>
                        </select>
                    </div>

                    <Button className="w-full" type="submit">Sign up</Button>
                </form>
                <p className="text-center text-sm text-zinc-500">Have an account? <Link to="/login" className="text-emerald-500">Login</Link></p>
            </Card>
        </div>
    );
}