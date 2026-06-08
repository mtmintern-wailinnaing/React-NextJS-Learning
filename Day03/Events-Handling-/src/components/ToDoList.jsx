export const ToDoList = () => {
    const todos = [
        { id: 1, task: "To Study ES6 Features...", isCompleted: true },
        { id: 2, task: "Components Structure and Functional Components...", isCompleted: true },
        { id: 3, task: "Passing Data From Parent to Child...", isCompleted: true },
        { id: 4, task: "Events Handling...", isCompleted: true },
        { id: 5, task: "Conditional Rendering...", isCompleted: true },
        { id: 5, task: "Components Life Cycle...", isCompleted: false },
    ]

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
            <h2>My Tasks ...</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>{todo.task} <span style={{ fontSize: '18px', fontWeight: 700, color: todo.isCompleted ? "green" : "yellow" }}> {todo.isCompleted ? "Done" : "Progress"}</span></li>
                ))}
            </ul>
        </div>
    )
}