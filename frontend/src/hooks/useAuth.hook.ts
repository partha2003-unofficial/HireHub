import { api } from "@/lib/api.lib";
import { useAuthStore, type User } from "@/store/Auth.store";
import { useMutation } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

type AuthResponse = {
    message: string,
    user?: User
}

async function submitAuthfrom(url: string, from: FormData): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>(url, Object.fromEntries(from))
    return data;
}

export function useSignin() {
    const usenavigate = useNavigate();
    const uselocation = useLocation();
    const destination = uselocation.state?.from ?? '/';

    const setUser = useAuthStore(state => state.setUser);

    return useMutation({
        mutationFn: (data: FormData) => submitAuthfrom('/user/signin', data),
        onSuccess: ({ message, user }) => {
            setUser(user!);
            toast.success(message);
            usenavigate(destination, { replace: true })
        },
        onError: (error) => toast.error(error.message, { toastId: 'auth-error' })
    })
}