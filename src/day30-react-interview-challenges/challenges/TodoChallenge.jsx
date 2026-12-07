import { useState } from "react";

function TodoChallenge() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = (event) => {
    event.preventDefault();

    if (!todo.trim()) return;

    setTodos((previousTodos) => [
      ...previousTodos,
      { id: Date.now(), text: todo.trim() },
    ]);

    setTodo("");
  };

  const deleteTodo = (id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((item) => item.id !== id)
    );
  };

  return (
    <section>
      <h2>2. Todo List Challenge</h2>

      <form onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Enter a todo"
          value={todo}
          onChange={(event) => setTodo(event.target.value)}
        />

        <button type="submit">Add Todo</button>
      </form>

      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => deleteTodo(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default TodoChallenge;
