import { createContext, useReducer } from "react";

export const CreateTodoItemContext = createContext([]);

const todoItemReducer = (currTodoItems, action) => {
  let newTodoItems = currTodoItems;
  if (action.type === "NEW_ITEM") {
    newTodoItems = [
      ...currTodoItems,
      { name: action.payload.todoItem, date: action.payload.todoDate },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter(
      (item) => item.name !== action.payload.todoItems,
    );
  }
  return newTodoItems;
};
const TodoItemsContextProvider = ({ children }) => {
     const [todos, dispatchTodoItems] = useReducer(todoItemReducer, []);

  let addNewItem = (todoItem, todoDate) => {
    const newItemAction = {
      type: "NEW_ITEM",
      payload: {
        todoItem,
        todoDate,
      },
    };
    dispatchTodoItems(newItemAction);
  };
  let deleteItem = (todoItems) => {
    const deleteItems = {
      type: "DELETE_ITEM",
      payload: {
        todoItems,
      },
    };
    dispatchTodoItems(deleteItems);
  };
  return(
   <CreateTodoItemContext.Provider
      value={{
        todos: todos,
        addNewItem: addNewItem,
        deleteItem,
      }}
    >
            {children}
    </CreateTodoItemContext.Provider>);

};
export default TodoItemsContextProvider;