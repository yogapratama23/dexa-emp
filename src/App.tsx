import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import HomePage from './pages/Home'
import NotFoundPage from './pages/NotFound'
import LoginPage from './pages/Login'
import ProfilePage from "./pages/Profile";
import AttendancePage from "./pages/Attendance";
import AttendanceSummary from "./pages/AttendanceSummary";
import { useEffect } from "react";
import { useEmployeeStore } from "./stores/useEmployeeStore";

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          path: '',
          element: <HomePage />
        },
        {
          path: 'login',
          element: <LoginPage />
        },
        {
          path: 'profile',
          element: <ProfilePage />
        },
        {
          path: 'attendance',
          element: <AttendancePage />
        },
        {
          path: 'attendance-summary',
          element: <AttendanceSummary />
        },
        {
          path: '*',
          element: <NotFoundPage />
        }
      ]
    }
  ])

  const { fetchMe } = useEmployeeStore();
  useEffect(() => {
    fetchMe();
  }, []);
  
  return <RouterProvider router={router} />;
}

export default App
