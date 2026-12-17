import { api } from "@/lib/api.lib";
import { useAuthStore, type User } from "@/store/Auth.store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";

type AuthResponse = {
    message: string,
    user?: User
}

async function submitAuthfrom(url: string, from: object): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>(url, from)
    return data;
}

//signin
export function useSignin() {
    const usenavigate = useNavigate();
    const uselocation = useLocation();
    const queryClient = useQueryClient();
    const destination = uselocation.state?.from ?? '/';

    const setUser = useAuthStore(state => state.setUser);

    return useMutation({
        mutationFn: (data: FormData) => submitAuthfrom('/user/signin', Object.fromEntries(data)),
        onSuccess: ({ message, user }) => {
            setUser(user!);
            queryClient.setQueryData(['session'], user);
            toast.success(message);
            usenavigate(destination, { replace: true })
        },
        onError: (error) => toast.error(error.message, { toastId: 'auth-error' })
    })
}

//signup
export function useSignup() {
    const setUser = useAuthStore(state => state.setUser)
    const usenavigate = useNavigate();
    const queryClient = useQueryClient();
    const uselocation = useLocation();
    const destination = uselocation.state?.from ?? '/';

    return useMutation({
        mutationFn: (fromData: object) => submitAuthfrom('/user/signup', fromData),
        onSuccess: ({ user, message }) => {
            setUser(user!)
            queryClient.setQueryData(['session'], user);
            toast.success(message)
            usenavigate(destination, { replace: true })
        },
        onError: (error) => toast.error(error.message)
    })
}

//logout
export function useLogout() {
    const { setUser } = useAuthStore()
    const useNavigation = useNavigate();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            const { data } = await api.post('/user/logout')
            return data;
        },
        onSuccess: ({ message }) => {
            setUser(null);
            queryClient.setQueryData(['session'], null);
            useNavigation("/", { replace: true })
            toast.success(message);
        },
        onError: (error) => {
            if (error.message === "user is already loggedout") {
                setUser(null)
                queryClient.setQueryData(['session'], null);
                useNavigation('/', { replace: true })
            }
            toast.error(error.message);
        }
    })
}