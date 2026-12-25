import TodoHeader from "./components/TodoHeader";
import TodoItem1 from "./components/TodoItem1";
import MappingListsOfItems from "./components/MappingListsOfItems";
import "./App.css";


function App() {
  let ListOfTodosItem=[
    {todoItem:"Buy Milk",todoDate:"4/10/2023"},
    {todoItem:"Buy Bread",todoDate:"4/11/2023"},
    {todoItem:"Buy Eggs",todoDate:"4/12/2023"},
  ]
  return (
  <>
      <TodoHeader />
      <TodoItem1 />
      <div classNameName="Todo-item">
      <MappingListsOfItems itemsLists={ListOfTodosItem}/>
      </div>
    </>
  );
}

export default App;
