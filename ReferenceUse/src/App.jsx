import TodoHeader from "./components/TodoHeader";
import TodoItem1 from "./components/TodoItemAdd";
import MappingListsOfItems from "./components/MappingListsOfItems";
import "./App.css";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  const [todos, setTodos] = useState([]);

  let handleNewItem = (todoItem, todoDate) => {
    setTodos((currentValue) => [
      ...currentValue,
      { todoItem: todoItem, todoDate: todoDate },
    ]);
  };
  let handleDeleteItem = (todoItems) => {
    const updatedTodos = todos.filter((item) => item.todoItem !== todoItems);

    setTodos(updatedTodos);
  };
  return (
    <>
      <TodoHeader />
      <TodoItem1 onNewItem={handleNewItem} />
      <WelcomeMessage itemsLists={todos}></WelcomeMessage>
      <div classNameName="Todo-item">
        <MappingListsOfItems
          itemsLists={todos}
          deleteButtonClick={handleDeleteItem}
        ></MappingListsOfItems>
      </div>
    </>
  );
}

export default App;
