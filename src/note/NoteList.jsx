import Note from "./Note"
import { useContext } from "react"
import { NotesContext } from "./NoteContext"
import { useState } from "react"
import { useRef } from "react"
import { useMemo } from "react"

export default function NoteList(){
    const notes = useContext(NotesContext)
    const [search, setSearch] = useState("")
    const searchInput = useRef(null)

    const filteredNotes = useMemo(() => {
        console.info("filtering notes")
        return notes.filter(note => note.text.includes(search))
    }, [notes, search])

    function handleSearch(){
        console.info("search")
        setSearch(searchInput.current.value)
    }

    return(
        <>
            <br/>
            <input ref={searchInput} placeholder="search" /> 
            <button onClick={handleSearch}>search</button> 
            <ul>
                {filteredNotes.map(note => (
                    <li key={note.id}>
                        <Note note={note}/>
                    </li>
                ))}
            </ul>
        </>
    )
}