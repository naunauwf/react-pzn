import { useState } from "react"
import Counter from "./Counter.jsx"

export default function CounterApp(){
    const [show2, setShow2] = useState(true)

    function handleChange(a){
        setShow2(a.target.checked)
    }

    return(
        <div>
            {show2 ? <Counter key="1" name="ucup"/> : <Counter key="2" name="asep"/>}

            <input type="checkbox" checked={show2} onChange={handleChange}/> tampilkan counter 2
        </div>
    )
}