import { useRef } from "react";
import { useState } from "react"
import GuestBookForm from "./GuestBookForm";

export default function GuestBook(){
    const [name, setName] = useState("")
    const [message, setMessage] = useState("")

    const nameInput = useRef(null)

    function handleClick(e){
        e.preventDefault();
        setName("")
        setMessage("")

        nameInput.current.focus()
        alert(`name: ${name} message: ${message}`)
    }
    return(
        <>
            <h1>guest book</h1>
            <form >
                <GuestBookForm ref={nameInput} name={name} setName={setName}/>
                <label htmlFor="message">message</label> <br/>
                <textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)}/> <br/>
                <button type="submit" onClick={handleClick}>submit</button>
            </form>
        </>
    )
}