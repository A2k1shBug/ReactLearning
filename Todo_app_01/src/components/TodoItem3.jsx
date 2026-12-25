function TodoItem3() {
  let todoName = "Go to College";
  let todoDate = "4/10/2023";
  return (
    <div className="container">
      <div className="row todo-row">
        <div className="col-4">{todoName}</div>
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
export default TodoItem3;
