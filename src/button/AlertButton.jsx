import { useRef } from "react"

export default function AlertButton({text, message}) {
    const counter = useRef(0)

    function HandleClick(e){
        console.info(e.target)
        alert(`${message} ${counter.current++}`)
    }

    return (
        <button onClick={HandleClick}>{text}</button>
    )
}