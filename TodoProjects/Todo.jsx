import './Todo.css';
import { useState, useEffect } from "react";
import { LiaCheckSolid } from "react-icons/lia";
import { CiCircleRemove } from "react-icons/ci";
import TodoDate from './TodoDate';

const todosKey = "reactTodo";

export const Todo = () => {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [showSecondInput, setShowSecondInput] = useState(false);
  const [taskDate, setTaskDate] = useState("");
  const [tasks, setTasks] = useState(() => {
    const rawTools = localStorage.getItem(todosKey);
    return rawTools ? JSON.parse(rawTools) : [];
  });

  useEffect(() => {
    localStorage.setItem(todosKey, JSON.stringify(tasks));
  }, [tasks]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const fullTask = `${input1} ${input2}`.trim();
    if (!fullTask) return;

    const exists = tasks.find(
      (task) => task.content.toLowerCase() === fullTask.toLowerCase()
    );
    if (exists) return;

    const newTask = {
      id: Date.now(),
      content: fullTask,
      date: taskDate,
      checked: false
    };

    setTasks([...tasks, newTask]);
    setInput1("");
    setInput2("");
    setShowSecondInput(false); // hide after submitting
    setTaskDate("");
  };

  const handleToggleCheck = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, checked: !task.checked } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleClearTasks = () => setTasks([]);

  return (
    <section className="todo-container">
      <header>
        <h1>Todo List</h1>
        <TodoDate />
      </header>

      <form onSubmit={handleFormSubmit} className="todo-form">
        <div className="dual-inputs">
          <input
            type="text"
            placeholder="Enter something..."
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            onFocus={() => setShowSecondInput(true)}
            className="task-input"
          />

          {showSecondInput && (
            <input
              type="text"
              placeholder="Continue here..."
              value={input2}
              onChange={(e) => setInput2(e.target.value)}
              className="task-input"
            />
          )}
        </div>

        <input
          type="date"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
          className="date-input"
        />

        <button type="submit" className="add-btn">Add Task</button>
      </form>

      <section className="myUnOrdList">
        {tasks.length > 0 ? (
          <ul>
            {tasks.map((task) => (
              <li key={task.id} className="todo-item">
                <div>
                  <span className={task.checked ? "checkList" : ""}>
                    {task.content}
                  </span>
                  <div className="date-field">
                    <small>Due: {task.date || "Not set"}</small>
                  </div>
                </div>
                <button
                  className="check-btn"
                  title="Mark as done"
                  onClick={() => handleToggleCheck(task.id)}
                >
                  <LiaCheckSolid className="checked" />
                </button>
                <button
                  className="delete-btn"
                  title="Delete task"
                  onClick={() => handleDeleteTask(task.id)}
                >
                  <CiCircleRemove />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-task">No tasks added yet.</p>
        )}
      </section>

      {tasks.length > 0 && (
        <section>
          <button className="clear-btn" onClick={handleClearTasks}>
            Clear All
          </button>
        </section>
      )}
    </section>
  );
};
