export default function GuestBookForm({ref, name, setName}){
    return(
        <>
            <label htmlFor="name">name</label> <br/>
            <input ref={ref} type="text" name="name" value={name} onChange={(e) => setName (e.target.value)}/><br/>
        </>
    )
}