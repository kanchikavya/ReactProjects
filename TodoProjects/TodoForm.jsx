export const TodoForm = ({
  inputValue,
  handleInputChange,
  taskDate,
  handleDateChange,
  handleFormSubmit
}) => {
  return (
    <form className="todo-form" onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder="Enter a task"
        value={inputValue}
        onChange={(e) => handleInputChange(e.target.value)}
      />
      <input
        type="date"
        value={taskDate}
        onChange={(e) => handleDateChange(e.target.value)}
      />
      <button type="submit">Add Task</button>
    </form>
  );
};
