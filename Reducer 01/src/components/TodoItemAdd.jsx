import { useContext, useRef } from "react";
import { CreateTodoItemContext } from "../store/todo-items-store";

function TodoItem1() {
  let contextObj = useContext(CreateTodoItemContext);
  let onNewItem = contextObj.addNewItem;

  const todoNameElement = useRef();
  const dueDateElement = useRef();
  const handleAddButtonClicked = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    todoNameElement.current.value = "";
    dueDateElement.current.value = "";
    onNewItem(todoName, dueDate);
  };
  return (
    <div classNameName="container ">
      <form classNameName="row" onSubmit={handleAddButtonClicked}>
        <div classNameName="col-4 ">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter a todo..."
          />
        </div>
        <div classNameName="col-4">
          <input type="date" ref={dueDateElement} />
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
