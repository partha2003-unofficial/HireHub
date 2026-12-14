import { api } from "@/lib/api.lib";
import { useAuthStore, type User } from "@/store/Auth.store";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";

type AuthResponse = {
    message?: string,
    user?: User
}

async function fatchCurrentUser(): Promise<AuthResponse | null> {
    try {
        const { data } = await api.get('/user/me');
        return data
    } catch (error) {
        if (axios.isAxiosError(error) && error?.status === 401) return null;
        throw error;
    }
}

export function useSession() {
    const { setUser } = useAuthStore();

    const { data: user, error, isPending, refetch } = useQuery({
        queryKey: ['session'],
        queryFn: async () => {
            const data = await fatchCurrentUser();
            if (data?.user) {
                setUser(data?.user)
            }
            return data?.user;
        },
        staleTime: Infinity,
        retry: false
    })

    return { error, isPending, refetch, user: user ?? null }
}