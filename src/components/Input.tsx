type InputProps = {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  disable?: boolean;
  action: (value: any) => void;
};

export default function Input({
  label, type, placeholder, value, action, disable
}: InputProps) {
  return <>
    <p className="font-semibold text-sm">{label}</p>
    <input
      type={type}
      className="bg-slate-100 rounded-lg p-2 indent-1 disabled:bg-transparent"
      placeholder={placeholder}
      value={value}
      onChange={e => action(e.target.value)}
      disabled={disable}
    />
  </>
}
