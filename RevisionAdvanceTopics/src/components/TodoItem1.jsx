import { useState } from "react";

function TodoItem1({ addNewTodoItem }) {
  const [inputTodoItem, setInputTodoItem] = useState("");
  const [dueDate, setDueDate] = useState("");
  let onHandleTodoItem = (event) => {
    setInputTodoItem(event.target.value);
  };
  let onHandleDueDate = (event) => {
    setDueDate(event.target.value);
  };
  let onHandleClick = () => {
    addNewTodoItem(inputTodoItem, dueDate);
    setInputTodoItem("");
    setDueDate("");
  };
  return (
    <div className="container ">
      <div className="row">
        <div className="col-4">
          <input
            type="text"
            value={inputTodoItem}
            placeholder="Enter a todo..."
            onChange={onHandleTodoItem}
          />
        </div>
        <div className="col-4">
          <input type="date" 
          value={dueDate}onChange={onHandleDueDate} />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success todo-button"
            onClick={onHandleClick}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem1;
