import { useState } from "react";

function TodoList() {
    const [todos, setTodos] = useState([
        { id: 1, text: "Learn React" },
        { id: 2, text: "Practice useState" },
    ]);

    const [newTodo, setNewTodo] = useState("");

    const addTodo = (e) => {
        e.preventDefault();

        if (newTodo.trim() === "") return;

        setTodos([
            ...todos,
            {
                id: Date.now(),
                text: newTodo,
            },
        ]);
        
        setNewTodo("");
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const editTodo = (id, newText) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, text: newText } : todo
            )
        );
    };

    return (
        <div>
            <h2>Todo List</h2>

            <form onSubmit={addTodo}>
                <input
                    type="text"
                    placeholder="Add new todo"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                />

                <button type="submit">Add</button>
            </form>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <input
                            type="text"
                            value={todo.text}
                            onChange={(e) => editTodo(todo.id, e.target.value)}
                        />

                        <button onClick={() => deleteTodo(todo.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;
