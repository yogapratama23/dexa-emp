import { useEffect, useRef, useState } from "react";
import { useProfileStore } from "../stores/useProfileStore";
import Avatar from "../components/Avatar";
import Input from "../components/Input";
import LinkButton from "../components/LinkButton";

export default function ProfilePage() {
    const { email, fullName, imageUrl, phoneNumber, position, isDisable, fetchEmployee, setIsDisable, fetchUpdateProfile, password, setPassword, setPhoneNumber, setImageUrl } = useProfileStore();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [file, setFile] = useState(null)

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const handleImageChange = (e: any) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile)
            const temporaryCloudUrl = URL.createObjectURL(selectedFile);
            setImageUrl(temporaryCloudUrl);
        }
    }

    const handleUpload = async (e: any) => {
        const baseUrl = import.meta.env.VITE_BASE_URL;
        e.preventDefault();
        if (!file) return alert('Please select a file first!');
        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await fetch(`${baseUrl}/minio/upload-image`, {
                method: 'POST',
                body: formData,
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Upload failed');
            }

            const data = await response.json();
            setImageUrl(data.url);

            fetchUpdateProfile()
        } catch (error) {
            console.error('Error uploading:', error);
            alert('Failed to upload image to backend');
        }
    }

    useEffect(() => {
        fetchEmployee();
    }, [])
    
    return <div className="w-full flex flex-col gap-4 items-center justify-center">
        <LinkButton title="Back to Home" url="/" />
        <Avatar imageUrl={imageUrl} />
        {
            !isDisable ? <button onClick={triggerFileInput} className="px-4 py-2 bg-slate-900 text-white rounded-xl">Ganti Foto</button> : null
        }
        <input
            className="hidden"
            type="file" 
            accept="image/*" 
            onChange={handleImageChange} 
            ref={fileInputRef}
        />
        <div className="flex flex-col gap-2">
            <Input action={() => {}} label="Full Name" placeholder="Full Name" type="text" value={fullName} disable />
            <Input action={() => {}} label="Email" placeholder="Email" type="text" value={email} disable />
            <Input action={() => {}} label="Position" placeholder="Position" type="text" value={position} disable />
            <Input action={setPhoneNumber} label="Phone Number" placeholder="Phone Number" type="text" value={phoneNumber} disable={isDisable} />
            {
                isDisable ? null : <Input action={setPassword} label="password" placeholder="Password" type="password" value={password} />
            }
        </div>
        {
            isDisable ? <button onClick={setIsDisable} className="px-4 py-2 bg-green-500 text-white rounded-xl">Edit</button> : <button 
                onClick={handleUpload} className="px-4 py-2 bg-blue-500 text-white rounded-xl">Simpan</button>
        }
    </div>
}