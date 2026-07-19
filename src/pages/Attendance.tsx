import { useEffect } from "react";
import Avatar from "../components/Avatar";
import { useAttendanceStore } from "../stores/useAttendanceStore";
import { useEmployeeStore } from "../stores/useEmployeeStore";
import LinkButton from "../components/LinkButton";

export default function AttendancePage() {
    const { imageUrl, fullName } = useEmployeeStore();
    const { fetchTodayAttendance, recordTime, firstIn, lastOut } = useAttendanceStore();

    useEffect(() => {
        fetchTodayAttendance();
    },[])
    return <div className="w-full flex flex-col gap-4 items-center justify-center">
        <LinkButton title="Back to Home" url="/" />
        <div>
          <Avatar imageUrl={imageUrl} />
          <p className="text-xl text-center tracking-widest">{fullName}</p>
        </div>
        <div className="flex flex-col gap-2 items-center">
            <p className="font-semibold">Absen Hari ini</p>
            <div className="flex flex-row gap-4 border p-4 rounded-xl">
                <div className="flex flex-col items-center">
                    <p>Absen Masuk</p>
                    <p className="tracking-widest font-semibold">{firstIn}</p>
                </div>
                <div className="flex flex-col items-center">
                    <p>Absen Keluar</p>
                    <p className="tracking-widest font-semibold">{lastOut}</p>
                </div>
            </div>
            <div className="flex gap-2">
                <button onClick={() => recordTime("in")} className="px-4 py-2 bg-blue-500 text-white rounded-xl">Rekam Absen Masuk</button>
                <button onClick={() => recordTime("out")} className="px-4 py-2 bg-green-500 text-white rounded-xl">Rekam Absen Keluar</button>
            </div>
        </div>
    </div>
}