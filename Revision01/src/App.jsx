import TodoHeader from "./components/TodoHeader";
import TodoItem1 from "./components/TodoItem1";
import MappingListsOfItems from "./components/MappingListsOfItems";
import "./App.css";
import { useState } from "react";

function App() {
  let ListOfTodosItem = [
    { todoItem: "Buy Milk", todoDate: "4/10/2023" },
    { todoItem: "Buy Bread", todoDate: "4/11/2023" },
    { todoItem: "Buy Eggs", todoDate: "4/12/2023" },
  ];
  const [todoItem, setTodoItem] = useState(ListOfTodosItem);

  let addNewTodoItem = (newItem, dueDate) => {
    setTodoItem([
      ...todoItem,
      {
        todoItem: newItem,
        todoDate: dueDate,
      },
    ]);
  };

  let deleteTodoItem = (textToDelete) => {
    setTodoItem(todoItem.filter((item) => item.todoItem !== textToDelete));
  };
  return (
    <>
      <TodoHeader />
      <TodoItem1 addNewTodoItem={addNewTodoItem} />
      <div className="Todo-item">
        <MappingListsOfItems
          itemsLists={todoItem}
          removeItemTodo={deleteTodoItem}
        />
      </div>
    </>
  );
}

export default App;
