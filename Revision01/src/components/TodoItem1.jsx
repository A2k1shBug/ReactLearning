import { useRef } from "react";

function TodoItem1({ addNewTodoItem }) {
  const todoItem = useRef();
  const todoDate = useRef();

  let onHandleSubmit = (event) => {
    event.preventDefault();
    const itemValue = todoItem.current.value;
    const dateValue = todoItem.current.value;
    addNewTodoItem(itemValue, dateValue);
  };
  return (
    <div className="container ">
      <form className="row" onSubmit={onHandleSubmit}>
        <div className="col-4">
          <input type="text" ref={todoItem} placeholder="Enter a todo..." />
        </div>
        <div className="col-4">
          <input type="date" ref={todoDate} />
        </div>
        <div className="col-2">
          <button type="submit" className="btn btn-success todo-button">
            Add
          </button>
        </div>
      </form>
    </div>
  );
}
export default TodoItem1;
