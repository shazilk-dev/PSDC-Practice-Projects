import { useState } from "react";

const Todo = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "one" },
    { id: 2, text: "two" },
    { id: 3, text: "three" },
  ]);
  const [todo, setTodo] = useState({ id: 0, text: "" });

  const [button, setButton] = useState("Add Todo");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setTodo({ ...todo, text: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (todo.text.trim() === "") {
      alert("Please enter a todo item.");
      return;
    }

    if (button === "Update Todo") {
      const updatedTodos = todos.map((item) =>
        item.id === todo.id ? { ...item, text: todo.text } : item
      );
      console.log(todo);
      console.log(updatedTodos);
      setTodos(updatedTodos);
      setButton("Add Todo");
      setTodo({ id: 0, text: "" });
      return;
    }

    setTodos([{ ...todo, id: Date.now() }, ...todos]);
    setTodo({ id: 0, text: "" });
  };

  interface TodoItem {
    id: number;
    text: string;
  }

  const handleDelete = (item: TodoItem) => {
    const newTodos = todos.filter((todo) => todo.id !== item.id);
    setTodos(newTodos);
  };

  const handleEdit = (item: TodoItem) => {
    setButton("Update Todo");
    setTodo(item);
  };

  return (
    <>
      <section className="w-full h-screen flex flex-col items-center justify-center">
        <h1 className="title text-red-400 font-bold text-4xl m-5">TODO APP</h1>

        <div className="todo-form">
          <form action="" onSubmit={handleSubmit}>
            <input
              className="border-2 border-gray-300 rounded-md p-2 w-80 focus:outline-none focus:border-red-400 transition-colors duration-300"
              type="text"
              placeholder="Your todo ... "
              value={todo.text}
              name="newTask"
              onChange={handleChange}
            />
            <button className="bg-red-400 text-white font-bold py-2 px-4 rounded-md ml-2 hover:bg-red-500 transition-colors duration-300 cursor-pointer">
              {button}
            </button>
          </form>
        </div>
        <div className="todos mt-8 w-full max-w-xl">
          <ul className="space-y-4">
            {todos.length > 0 ? (
              todos.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between bg-white  shadow-md rounded-lg px-4 py-3"
                >
                  <span className="text-gray-800 text-lg font-medium">
                    {item.text}
                  </span>
                  <div className="flex space-x-2">
                    <button
                      className="text-green-500 hover:text-green-700 font-semibold px-3 py-1 rounded transition-colors duration-200 border border-green-200 hover:bg-green-50"
                      aria-label="Edit todo"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-500 hover:text-red-700 font-semibold px-3 py-1 rounded transition-colors duration-200 border border-red-200 hover:bg-red-50"
                      aria-label="Delete todo"
                      onClick={() => handleDelete(item)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))
            ) : (
              <li className="text-gray-400">No todos yet.</li>
            )}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Todo;
