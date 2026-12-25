import TodoHeader from "./components/TodoHeader";
import TodoItem1 from "./components/TodoItem1";
import TodoItem2 from "./components/TodoItem2";
import TodoItem3 from "./components/TodoItem3";
import "./App.css";

function App() {
  return (
  <>
      <TodoHeader />
      <TodoItem1 />
      <div classNameName="Todo-item">
      <TodoItem2 />
      <TodoItem3 />
      </div>
    </>
  );
}

export default App;
