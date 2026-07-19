import { create } from "zustand"

type State = {
  imageUrl: string;
  fullName: string;
  isLoading: boolean;
  isLoggedIn: boolean;
}

type Action = {
  setImageUrl: (imageUrl: string) => void;
  setFullName: (fullName: string) => void;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  fetchMe: () => Promise<void>;
}

export const useEmployeeStore = create<State & Action>((set, get) => ({
  imageUrl: "",
  fullName: "",
  isLoading: false,
  isLoggedIn: false,
  setImageUrl: (imageUrl: string) => set({ imageUrl }),
  setFullName: (fullName: string) => set({ fullName }),
  setIsLoggedIn: (isLoggedIn: boolean) => set({ isLoggedIn }),
  fetchMe: async () => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const response = await fetch(`${baseUrl}/auth/me`, {
      credentials: "include",
    });
    const { data } = await response.json();

    if (response.ok) {
      set({ isLoading: false, isLoggedIn: true, fullName: data.fullName, imageUrl: data.imageUrl });
    }
    return;
  },
}))
