import { create } from "zustand";
import { formatHour, newUtcDate, now } from "../helpers/dayjs";

type State = {
    firstIn: string;
    lastOut: string;
}

type Action = {
    fetchTodayAttendance: () => Promise<void>,
    recordTime: (status: 'in' | 'out') => Promise<void>
}

export const useAttendanceStore = create<State & Action>((set, get) => ({
    firstIn: '',
    lastOut: '',
    fetchTodayAttendance: async () => {
        const baseUrl = import.meta.env.VITE_BASE_URL;
        const startDate = now.local().startOf('day').format('YYYY-MM-DD HH:mm:ss')
        const endDate = now.local().endOf('day').format('YYYY-MM-DD HH:mm:ss')
        const params = {
            startDate: newUtcDate(startDate),
            endDate: newUtcDate(endDate),
        }
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${baseUrl}/attendance?${queryString}`, {
            credentials: "include",

        });
        const { data } = await response.json();
        if (response.ok) {
            set((state) => ({ ...state, firstIn: data[0].firstIn ? formatHour(data[0].firstIn) : '--:--', lastOut: data[0].lastOut ? formatHour(data[0].lastOut) : '--:--' }))
        }
    },
    recordTime: async (status: 'in' | 'out') => {
        const baseUrl = import.meta.env.VITE_BASE_URL;
        const response = await fetch(`${baseUrl}/attendance`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ status: status }),
        });
        await response.json();

        if (response.ok) {
            get().fetchTodayAttendance();
        }
        
        return;
    }
}))