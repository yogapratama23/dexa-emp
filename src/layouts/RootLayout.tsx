import { Outlet, useNavigate } from "react-router-dom";
import { useEmployeeStore } from "../stores/useEmployeeStore";

export default function RootLayout() {
  const navigate = useNavigate();
  const { fullName } = useEmployeeStore();
  const handleLogout = async () => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const response = await fetch(`${baseUrl}/auth/logout`, {
      method: 'POST',
      credentials: 'include', 
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      navigate('/login', { replace: true });
    }
  }
  return (
      <div className="min-h-screen min-w-screen flex flex-col">
          <header className="min-w-full bg-slate-900 h-[7vh] flex items-center justify-between px-4">
            <a href="/">
              <p className="font-semibold text-2xl text-white">Dexa Employee</p>
            </a>
            {
              !fullName ? null : <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-xl text-white tracking-widest ">Logout</button>
            }
          </header>
          <main className="min-w-full grow flex">
              <Outlet />
          </main>
      </div>
  )
}
