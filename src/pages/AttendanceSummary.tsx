import Avatar from "../components/Avatar";
import Input from "../components/Input";
import { useAttendanceSummaryStore } from "../stores/useAttendanceSummaryStore";
import { useEmployeeStore } from "../stores/useEmployeeStore";
import { newDate, newDateTime } from "../helpers/dayjs";
import { useEffect } from "react";
import LinkButton from "../components/LinkButton";

export default function AttendanceSummary() {
    const {imageUrl, fullName} = useEmployeeStore();
    const {attendances, startDate, endDate, setStartDate, setEndDate, fetchAttendanceSummary} = useAttendanceSummaryStore();

    useEffect(() => {
        fetchAttendanceSummary();
    }, [])

    return <div className="w-full flex flex-col gap-4 items-center justify-center">
        <LinkButton title="Back to Home" url="/" />
        <div>
          <Avatar imageUrl={imageUrl} />
          <p className="text-xl text-center tracking-widest">{fullName}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-8">
            <div>
                <Input label="Dari" action={setStartDate} placeholder="" type="date" value={newDate(startDate)} />
            </div>
            <div>
                <Input label="Sampai" action={setEndDate} placeholder="" type="date" value={newDate(endDate)} />
            </div>
            <button onClick={fetchAttendanceSummary} className="px-4 py-2 h-2/3 self-end bg-slate-900 text-white rounded-xl">Cari</button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse">
                <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3.5 text-sm font-semibold text-gray-700 tracking-wider">Masuk</th>
                    <th className="px-6 py-3.5 text-sm font-semibold text-gray-700 tracking-wider">Pulang</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {
                    attendances.length ? attendances.map((attendance, i) => <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 font-mono">{newDateTime(attendance.firstIn)}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 font-mono">{newDateTime(attendance.lastOut)}</td>
                    </tr>) : null
                }
                </tbody>
            </table>
        </div>


    </div>
}