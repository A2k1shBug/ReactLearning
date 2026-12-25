import TodoHeader from "./components/TodoHeader";
import TodoItem1 from "./components/TodoItemAdd";
import MappingListsOfItems from "./components/MappingListsOfItems";
import "./App.css";

import WelcomeMessage from "./components/WelcomeMessage";
import TodoItemsContextProvider, { CreateTodoItemContext } from "./store/todo-items-store";

function App() {
 
  return (
   <TodoItemsContextProvider>
      <TodoHeader />
      <TodoItem1 />
      <WelcomeMessage></WelcomeMessage>
      <div classNameName="Todo-item">
        <MappingListsOfItems></MappingListsOfItems>
      </div>
    </TodoItemsContextProvider>
  );
}

export default App;
