import { Button, Card, Input } from "@/components/Ui.component";
import { Link } from "react-router";


export default function Register() {

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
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
                            className="w-full cursor-pointer appearance-none rounded-lg border-2 border-indigo-500/60 bg-zinc-900 px-4 py-3 pr-10 font-medium text-white shadow-lg shadow-indigo-500/10 transition-all duration-200 hover:border-indigo-400 hover:bg-zinc-800 focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
                        >
                            <option value="CANDIDATE" className="bg-zinc-900 text-white">
                                CANDIDATE
                            </option>
                            <option value="EMPLOYER" className="bg-zinc-900 text-white">
                                EMPLOYER
                            </option>
                        </select>
                    </div>

                    <button type="submit"><Button className="w-full">Sign up</Button></button>
                </form>
                <p className="text-center text-sm text-zinc-500">Have an account? <Link to="/login" className="text-emerald-500">Login</Link></p>
            </Card>
        </div>
    );
}