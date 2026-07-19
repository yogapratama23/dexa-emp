import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import { useLoginStore } from "../stores/useLoginStore";
import { useEmployeeStore } from "../stores/useEmployeeStore";

export default function LoginPage() {
  const { username, password, setUsername, setPassword, fetchLogin } = useLoginStore();
  const navigate = useNavigate();
  const { isLoggedIn } = useEmployeeStore();
  if (isLoggedIn) navigate("/", { replace: true });

  const onClickLogin = async () => {
    const result = await fetchLogin();
    if (result) {
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="w-full flex items-center justify-center">
      <div className="w-full sm:w-1/3 px-2 py-4 rounded-lg flex flex-col gap-2 items-center justify-center">
        <p className="text-xl font-semibold">LOGIN FORM</p>
        <div className="flex flex-col gap-2 sm:w-1/2">
          <Input label="Email" type="text" placeholder="example@mail.com" value={username} action={setUsername} />
        </div>
        <div className="flex flex-col gap-2 sm:w-1/2">
          <Input label="Password" type="password" placeholder="password" value={password} action={setPassword} />
        </div>
        <button className="bg-slate-900 rounded-lg px-8 mt-4 text-white text-lg" onClick={onClickLogin}>Login</button>
      </div>
    </div>
  )
}
