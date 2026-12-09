import { create } from "zustand"

type Role = "EMPLOYER" | "CANDIDATE"

export type User = {
    _id: string;
    fullName: {
        firstName: string;
        lastName?: string;
    };
    email: string;
    role: Role | "GUEST";
    isActive: boolean;
    isVarified: boolean;
    createdAt: string;
    updatedAt: string;
};

type AuthSore = {
    user: User | null,
    setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthSore>(set => ({
    user: null,
    setUser: user => set({ user })
}))

