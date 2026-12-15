import TodoItem from "./TodoItem";

function MappingListsOfItems({itemsLists,deleteButtonClick}) {
    return(
        <>
            {itemsLists.map((item,index)=>{
                return(
                    <TodoItem key={index} 
                    
                    todoItem={item.todoItem} 
                    deleteButtonClick={deleteButtonClick}
                    todoDate={item.todoDate}/>
                )
            })}
        </>
    );

}
export default MappingListsOfItems;