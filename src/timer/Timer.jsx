import { useState } from "react"
import { useRef } from "react";

export default function Timer(){
    const [start, setStart] = useState(null);
    const [now, setNow] = useState(null);
    const timer = useRef(null);

    function handleStart(){
        setStart(Date.now())
        setNow(Date.now())

        timer.current = setInterval(() => {
            setNow(Date.now())
        }, 10)
    }

    function handleStop(){
        clearInterval(timer.current)
    }

    return(
        <>
            <h1>timer: {now - start} ms</h1>
            <button onClick={handleStart}>start</button>
            <button onClick={handleStop}>stop</button>
        </>
    )
}