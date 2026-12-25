import { useState } from "react";

function TodoItem1({ onAddItemButton }) {
  const [todoItem, setTodoItem] = useState("");
  const [todoDate, setTodoDate] = useState("");
  const handleTodoItemChange = (event) => {
    setTodoItem(event.target.value);
  };
  const handleTodoDateChange = (event) => {
    setTodoDate(event.target.value);
  };
  const onHandleButtonClick = () => {
    onAddItemButton(todoItem, todoDate);
    setTodoDate("");
    setTodoItem("");
  };
  return (
    <div className="container ">
      <div className="row">
        <div className="col-4">
          <input
            type="text"
            value={todoItem}
            placeholder="Enter a todo..."
            onChange={handleTodoItemChange}
          />
        </div>
        <div className="col-4">
          <input type="date" value={todoDate} onChange={handleTodoDateChange} />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success todo-button "
            onClick={onHandleButtonClick}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem1;
