import { useOnline } from "./OnlineHook";

export default function Online(){
    const isOnline = useOnline()
    
    return(
        <>
            <h1>
                {isOnline ? "0nline" : "Offline"}
            </h1>
        </>
    )
}