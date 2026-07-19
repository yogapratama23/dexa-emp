import { Navigate } from "react-router-dom";
import { useEmployeeStore } from "../stores/useEmployeeStore";
import LinkButton from "../components/LinkButton";
import Avatar from "../components/Avatar";
import { useEffect } from "react";

export default function HomePage() {
  const { isLoggedIn, fullName, imageUrl, fetchMe } = useEmployeeStore();
  if (!isLoggedIn) return <Navigate to="/login" />;

  useEffect(() => {
    fetchMe();
  }, [])

  return (
    <div className="w-full flex flex-col gap-4 items-center justify-center">
      <div>
          <Avatar imageUrl={imageUrl} />
          <p className="text-xl text-center tracking-widest">{fullName}</p>
      </div>
      <div className="flex gap-4">
        <LinkButton url="/profile" title="Profil" />
        <LinkButton url="/attendance" title="Absen" />
        <LinkButton url="/attendance-summary" title="Summary Absen" />
      </div>
    </div>
  );
}
