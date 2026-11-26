import TodoItem from "./TodoItem";

function MappingListsOfItems({itemsLists}) {
    return(
        <>
            {itemsLists.map((item,index)=>{
                return(
                    <TodoItem key={index} todoItem={item.todoItem} todoDate={item.todoDate}/>
                )
            })}
        </>
    );

}
export default MappingListsOfItems;