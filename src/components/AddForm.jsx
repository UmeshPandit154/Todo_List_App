import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const submitHandler = (evt) => {
    evt.preventDefault();
    if (task.trim() === "") return; // खाली task add न हो
    console.log(task);
    dispatch(addTodo(task));
    setTask(""); // input reset
  };

  return (
    <>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task" className="text-black text-shadow-black" required
        />
        <button type="submit">Add Task</button>
      </form>
    </>
  );
}