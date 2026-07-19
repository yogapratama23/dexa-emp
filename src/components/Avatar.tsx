export default function Avatar({ imageUrl }: { imageUrl: string }) {
    return imageUrl ? <img src={imageUrl} className="w-32 aspect-square object-cover rounded-full" /> : <div className="w-32 aspect-square object-cover rounded-full bg-slate-100 items-center flex justify-center">
        Img
    </div>
}