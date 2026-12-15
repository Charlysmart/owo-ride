export default function Button ({label, extraClass} : {label : string, extraClass : string}){
    return (
        <button className={`rounded-xl text-xxl font-semibold ${extraClass}`}>
            {label}
        </button>
    );
}