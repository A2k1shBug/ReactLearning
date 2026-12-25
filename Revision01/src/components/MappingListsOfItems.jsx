import TodoItem from "./TodoItem";

function MappingListsOfItems({itemsLists,removeItemTodo}) {
    return(
        <>
            {itemsLists.map((item,index)=>{
                return(
                    <TodoItem key={index} todoItem={item.todoItem} todoDate={item.todoDate} removeItemTodo={removeItemTodo}/>
                )
            })}
        </>
    );

}
export default MappingListsOfItems;