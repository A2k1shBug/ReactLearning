function ErrorMessage(props) {
    const { ListOfItems } =props;
    return (
        <>
         {ListOfItems.length === 0 
        && <h1>No items found</h1>}
        </>
    );
}
export default ErrorMessage;
