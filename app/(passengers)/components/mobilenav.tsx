import { Headset, History, Home, Settings, User2, Wallet } from "lucide-react"

const MobileNav = () => {
    return (
        <nav className="flex justify-between fixed w-full h-25 bottom-0 bg-white rounded-t-2xl text-gray-600 *:flex *:flex-col *:items-center *:justify-center *:gap-2 text-[18px] font-sans font-medium p-3">
            <li className="text-green-700 rounded-2xl"><Home /> Home</li>
            <li className="rounded-2xl"><History /> My Rides</li>
            <li className="rounded-2xl"><Wallet /> Wallet</li>
            <li className="rounded-2xl"><User2 /> Profile</li>
            <li className="rounded-2xl"><Settings /> Settings</li>
        </nav>
    )
}

export default MobileNav;