import { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    setTasks(JSON.parse(savedTasks));
  }
}, []);

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  const handleAddTask = () => {
    if (task === "") return;

    setTasks([
  ...tasks,
  { text: task, completed: false }
]);
    setTask("");
  };

  const handleDeleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((item, index) => index !== indexToDelete);
    setTasks(newTasks);
  };

  const handleCompleteTask = (indexToComplete) => {
  const updatedTasks = tasks.map((item, index) =>
    index === indexToComplete
      ? { ...item, completed: !item.completed }
      : item
  );

  setTasks(updatedTasks);
};

const handleClearAll = () => {
  setTasks([]);
}

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand" href="#">
            My Todo App
          </a>
        </div>
      </nav>

      <div className="container mt-5">
        <h2>Add Your Task</h2>

        <div className="input-group mt-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button className="btn btn-primary" onClick={handleAddTask}>
            Add
          </button>

          <button className="btn btn-danger" onClick={handleClearAll}>
            Clear All
          </button>
        </div>

        <ul className="list-group mt-4">
          {tasks.map((item, index) => (
  <li
    key={index}
    className="list-group-item d-flex justify-content-between"
  >
    <span
      style={{
        textDecoration: item.completed ? "line-through" : "none"
      }}
    >
      {item.text}
    </span>

    <div>
      <button
        className="btn btn-success btn-sm me-2"
        onClick={() => handleCompleteTask(index)}
      >
        Done
      </button>

      <button
        className="btn btn-danger btn-sm"
        onClick={() => handleDeleteTask(index)}
      >
        Delete
      </button>
    </div>
  </li>
))}
        </ul>
      </div>
    </>
  );
}

export default App;