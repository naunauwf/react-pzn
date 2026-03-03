import { useState } from "react"

export default function Counter() {

    let [counter, setCounter] = useState(0)

    console.info(`render counter ${counter}`)

    function handleClick(){
        // closure 
        setCounter((c) => c + 1)
        setCounter((c) => c + 1)
        setCounter((c) => c + 1)
        // counter still 0
        console.log(counter)
    }

    return (
        <div>
            <div>
                <button onClick={handleClick}>increment</button>
            </div>
            <h1>counter: {counter}</h1>
        </div>
    )
}