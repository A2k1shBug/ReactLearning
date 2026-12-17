import { useContext } from "react";
import TodoItem from "./TodoItem";
import { CreateTodoItemContext } from "../store/todo-items-store";

function MappingListsOfItems() {
  let contextObj = useContext(CreateTodoItemContext);
  let itemsLists = contextObj.todos;
  return (
    <>
      {itemsLists.map((item, index) => {
        return (
          <TodoItem
            key={index}
            todoItem={item.todoItem}
            todoDate={item.todoDate}
          />
        );
      })}
    </>
  );
}
export default MappingListsOfItems;
