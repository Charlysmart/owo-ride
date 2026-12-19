import logo from "@/public/images/logo.png";
import { Headset, History, Home, Settings, User2, Wallet } from "lucide-react";
import Image from "next/image";
export default function SideBar () {
    return (
        <aside className="bg-green-800 h-full px-5 py-10">
            <div className="w-full flex justify-center">
                <Image src={logo} alt="Owo Logo" className="w-25" />
            </div>
            
            <nav className="space-y-5">
                <li className="text-white flex items-center gap-5 text-[18px] font-sans font-medium p-3 rounded-2xl"><Home /> Home</li>
                <li className="text-white flex items-center gap-5 text-[18px] font-sans font-medium p-3 rounded-2xl"><History /> My Rides</li>
                <li className="text-white flex items-center gap-5 text-[18px] font-sans font-medium p-3 rounded-2xl"><Wallet /> Wallet</li>
                <li className="text-white flex items-center gap-5 text-[18px] font-sans font-medium p-3 rounded-2xl"><User2 /> Profile</li>
                <li className="text-white flex items-center gap-5 text-[18px] font-sans font-medium p-3 rounded-2xl"><Settings /> Settings</li>
                <li className="text-white flex items-center gap-5 text-[18px] font-sans font-medium p-3 rounded-2xl"><Headset /> Help & Support</li>
            </nav>
        </aside>
    )
}