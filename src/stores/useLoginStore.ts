import { create } from "zustand";
import { useEmployeeStore } from "./useEmployeeStore";

type State = {
  username: string;
  password: string;
  errorMessage: string;
}

type Actions = {
  setUsername: (username: string) => void;
  setPassword: (password: string) => void;
  fetchLogin: () => Promise<boolean>;
}

export const useLoginStore = create<State & Actions>((set, get) => ({
  username: "",
  password: "",
  setUsername: (username: string) => set({ username }),
  setPassword: (password: string) => set({ password }),
  errorMessage: '',
  fetchLogin: async () => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const empStore = useEmployeeStore.getState();
    const response = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ username: get().username, password: get().password }),
    });
    const data = await response.json();
    if (response.ok) {
      set({ errorMessage: '' });
      empStore.setIsLoggedIn(true);
      return true;
    } else {
      set({ errorMessage: data.message });
      return false;
    }
  },
}));
