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
  const onHandleButtonClick = (event) => {
    onAddItemButton(todoItem, todoDate);
    event.preventDefault();
    setTodoDate("");
    setTodoItem("");
  };
  return (
    <div classNameName="container ">
      <form classNameName="row" onSubmit={onHandleButtonClick}>
        <div classNameName="col-4 ">
          <input
            type="text"
            value={todoItem}
            placeholder="Enter a todo..."
            onChange={handleTodoItemChange}
          />
        </div>
        <div classNameName="col-4">
          <input type="date" value={todoDate} onChange={handleTodoDateChange} />
        </div>
        <div classNameName="col-2">
          <button type="submit" classNameName="btn btn-success todo-button ">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
export default TodoItem1;
