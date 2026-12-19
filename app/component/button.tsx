import { ReactNode } from "react";

export function Button ({label, extraClass} : {label : ReactNode, extraClass : string}){
    return (
        <button className={`rounded-xl text-xxl flex gap-1 items-center justify-center font-semibold ${extraClass}`}>
            {label}
        </button>
    );
}


export const AuthButton = ({ label } : { label : ReactNode }) => {
    const style = {
        background : "linear-gradient(to right, rgba(255, 255, 255, 0.404) 0%, rgba(255, 255, 255, 0.404) 30%, transparent 70%, rgba(255, 255, 255, 0.404) 100%)"
    }
    return (
        <button className="bg-green-900 text-[15px] text-white font-semibold relative w-full h-12 flex gap-2 items-center justify-center rounded-full">
            {label}
            <span className="block absolute top-0 left-0 w-full h-full border" style={style} />
        </button>
    );
}


export const AuthButtonOutline = ({ label } : { label : ReactNode }) => {
    return (
        <button className="bg-white text-[15px] text-black font-semibold relative w-full h-12 flex gap-2 items-center justify-center border-2 border-gray-200 rounded-full">
            {label}
        </button>
    );
}