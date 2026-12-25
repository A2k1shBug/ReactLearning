import { useContext } from "react";
import styes from "./WelcomeMessage.module.css";
import { CreateTodoItemContext } from "../store/todo-items-store";
function WelcomeMessage() {
  let contextObj = useContext(CreateTodoItemContext);
  const itemsLists=contextObj.todos;
  return (
    <>
      {itemsLists.length === 0 && (
        <h4 classNameName={styes.welComeMessage}>
          Have a Enjoying your day with Todo App.
        </h4>
      )}
    </>
  );
}
export default WelcomeMessage;
