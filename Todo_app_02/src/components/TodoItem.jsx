function TodoItem({todoItem,todoDate}) {
  return (
    <div className="container">
      <div className="row todo-row">
        <div className="col-4">{todoItem}</div>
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
export default TodoItem;