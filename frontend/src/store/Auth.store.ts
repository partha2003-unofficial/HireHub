import { create } from "zustand"

type Role = "EMPLOYER" | "CANDIDATE"

export type User = {
    fullName: {
        firstName: string,
        lastName?: string
    },
    email: string,
    role: Role | "GUEST"
}

type AuthSore = {
    user: User | null,
    setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthSore>(set => ({
    user: null,
    setUser: user => set({ user })
}))

