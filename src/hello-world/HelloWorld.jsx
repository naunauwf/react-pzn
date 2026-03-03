import './HelloWorld.css'

export default function HelloWorld() {
    const props = {
        text: 'Hello World from Spread Syntax'
    }
    return (
        <>
            <HeaderHelloWorld {...props} />
            <ParagraphHelloWorld />
        </>
    )
}

function HeaderHelloWorld({text = 'lupa kasi text :0'}) {
    return(
        <h1 className="title">{text.toUpperCase()}</h1>
        
    )
}

function ParagraphHelloWorld() {
    const text = 'Congrats for ur reactjs phase, ioo! *20/03/2025 23:43';
    return(
        <p className="content">{text.toLowerCase()}</p>
    )
}