import { useContext } from "react";
import { CreateTodoItemContext } from "../store/todo-items-store";

function TodoItem({ todoItem, todoDate }) {
  const { deleteItem } = useContext(CreateTodoItemContext);


  return (
    <div classNameName="container">
      <div classNameName="row todo-row">
        <div classNameName="col-4">{todoItem}</div>
        <div classNameName="col-4">{todoDate}</div>
        <div classNameName="col-2">
          <button
            type="button"
            classNameName="btn btn-danger todo-button"
            onClick={() => {
              deleteItem(todoItem);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem;
