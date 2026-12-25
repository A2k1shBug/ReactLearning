import TodoHeader from "./components/TodoHeader";
import TodoItem1 from "./components/TodoItemAdd";
import MappingListsOfItems from "./components/MappingListsOfItems";
import "./App.css";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";
import { CreateTodoItemContext } from "./store/todo-items-store";

function App() {
  const [todos, setTodos] = useState([]);

  let addNewItem = (todoItem, todoDate) => {
    setTodos((currentValue) => [
      ...currentValue,
      { todoItem: todoItem, todoDate: todoDate },
    ]);
  };
  let deleteItem = (todoItems) => {
    const updatedTodos = todos.filter((item) => item.todoItem !== todoItems);

    setTodos(updatedTodos);
  };
  return (
    <CreateTodoItemContext.Provider
      value={{
        todos: todos,
        addNewItem: addNewItem,
        deleteItem,
      }}
    >
      <TodoHeader />
      <TodoItem1 />
      <WelcomeMessage></WelcomeMessage>
      <div classNameName="Todo-item">
        <MappingListsOfItems></MappingListsOfItems>
      </div>
    </CreateTodoItemContext.Provider>
  );
}

export default App;
