
import { useSelector, useDispatch } from "react-redux";
import AddForm from "./AddForm";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";

export default function Todo() {
  const todos = useSelector((state) => state.todos) || [];
  const dispatch = useDispatch();

  return (
    <div className="todo-app min-w-screen min-h-screen bg-gray-100 flex flex-col items-center p-4">
      <AddForm />
      <h2 className="bg-amber-600 text-white text-2xl md:text-3xl font-bold w-full text-center py-3 rounded">
        Todo List App
      </h2>
      <ul className="bg-yellow-500 text-black w-full max-w-md mt-4 rounded shadow p-4 space-y-2">
        {todos.length === 0 ? (
          <li className="text-center text-gray-700">No tasks yet!</li>
        ) : (
          todos.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-white rounded px-3 py-2 shadow-sm"
            >
              <span
                className={`flex-1 ${
                  todo.isDone ? "line-through text-gray-400" : "text-black"
                }`}
              >
                {todo.task}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-sm"
                >
                  Delete
                </button>
                <button
                  onClick={() => dispatch(markAsDone(todo.id))}
                  className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-sm"
                >
                  Done
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}