import { create } from "zustand";

type State = {
    id: string;
    fullName: string;
    imageUrl: string;
    email: string;
    phoneNumber: string;
    position: string;
    employeeType: string;
    password: string;
    isDisable: boolean;
}

type Action = {
    fetchEmployee: () => Promise<void>
    setImageUrl: (imageUrl: string) => void
    setPassword: (password: string) => void
    setPhoneNumber: (phoneNumber: string) => void
    setIsDisable: () => void
    fetchUpdateProfile: () => Promise<void>
}

export const useProfileStore = create<State & Action>((set, get) => ({
    id: '',
    email: '',
    employeeType: '',
    fullName: '',
    imageUrl: '',
    phoneNumber: '',
    position: '',
    password: '',
    isDisable: true,
    fetchEmployee: async () => {
        const baseUrl = import.meta.env.VITE_BASE_URL;
        const response = await fetch(`${baseUrl}/employee/profile`, {
        credentials: "include",
        });
        const { data } = await response.json();

        if (response.ok) {
            const { id, email, employeeType, fullName, imageUrl, phoneNumber, position } = data;
            set({ id, email, employeeType, fullName, imageUrl, phoneNumber, position })
        }
        return;
    },
    setPhoneNumber: (phoneNumber: string) => set({ phoneNumber }),
    setPassword: (password: string) => set({ password }),
    setImageUrl: (imageUrl: string) => set({ imageUrl }),
    setIsDisable: () => set((state) => ({ ...state, isDisable: !get().isDisable })),
    fetchUpdateProfile: async () => {
        const payload: any = {
            id: get().id,
            phoneNumber: get().phoneNumber,
            imageUrl: get().imageUrl,
        }
        if (get().password) payload.password = get().password

        const baseUrl = import.meta.env.VITE_BASE_URL;
        const response = await fetch(`${baseUrl}/employee/update`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
        });

        await response.json();
        
        if (response.ok) {
            await get().fetchEmployee();
        }

        set((state) => ({ ...state, isDisable: true }))

        return;

    }
}))