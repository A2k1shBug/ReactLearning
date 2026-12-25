function TodoItem2() {
  let todoField="Buy Milk";
  let todoDate="4/10/2023";
  return (
    <div className="container">
      <div className="row todo-row">
        <div className="col-4">{todoField}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button type="button" className="btn btn-danger todo-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem2;
