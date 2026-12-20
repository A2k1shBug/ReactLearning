import { useContext } from "react";
import { CreateTodoItemContext } from "../store/todo-items-store";

function TodoItem({ todoItem, todoDate }) {
  const { deleteItem } = useContext(CreateTodoItemContext);


  return (
    <div className="container">
      <div className="row todo-row">
        <div className="col-4">{todoItem}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger todo-button"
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
