import { create } from "zustand";
import { newUtcDate, now } from "../helpers/dayjs";

type State = {
    startDate: string;
    endDate: string;
    attendances: any[];
}

type Action = {
    setStartDate: (startDate: string) => void;
    setEndDate: (endDate: string) => void;
    fetchAttendanceSummary: () => Promise<void>;
}

export const useAttendanceSummaryStore = create<State & Action>((set, get) => ({
    startDate: now.local().startOf('month').format('YYYY-MM-DD HH:mm:ss'),
    endDate: now.local().endOf('day').format('YYYY-MM-DD HH:mm:ss'),
    attendances: [],
    setStartDate: (startDate: string) => set(({ startDate })),
    setEndDate: (endDate: string) => set({ endDate }),
    fetchAttendanceSummary: async () => {
        const baseUrl = import.meta.env.VITE_BASE_URL;
        const params = {
            startDate: newUtcDate(get().startDate),
            endDate: newUtcDate(get().endDate),
        }
        const queryString = new URLSearchParams(params).toString();
        const response = await fetch(`${baseUrl}/attendance?${queryString}`, {
            credentials: "include",

        });
        const { data } = await response.json();
        
        if (response.ok) {
            set((state) => ({ ...state, attendances: [...data] }))
        }

        return;
    }
}))
