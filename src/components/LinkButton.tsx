type LinkButtonProps = {
    url: string;
    title: string;
}

export default function LinkButton({ url, title }: LinkButtonProps) {
    return <a href={url}>
        <button className="bg-slate-900 px-4 py-2 rounded-xl text-white tracking-widest">{title}</button>
    </a>
}