import ToDo from "./ToDo";

export default function ToDoList() {
    const data = [
        {
            id: 0,
            text: 'learn HTML',
            isCompleted: true
        },
        {
            id: 1,
            text: 'learn CSS',
            isCompleted: true,
        },
        {
            id: 2,
            text: 'learn JavaScript',
            isCompleted: true,
        },
        {
            id:3,
            text: 'learn ReactJS',
            isCompleted: false
        },
        {
            id: 4,
            text: 'learn ReactJS Router',
            isCompleted: false
        }
    ]

return (
    <ul>
        {data.map((todo) => (
            <ToDo key={todo.id} {...todo} />
        ))}
    </ul>
    )
}
