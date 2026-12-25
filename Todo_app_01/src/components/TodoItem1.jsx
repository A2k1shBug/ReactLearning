function TodoItem1() {
  return (
    <div className="container ">
      <div class="row">
        <div class="col-4">
          <input type="text" placeholder="Enter a todo..." />
        </div>
        <div class="col-4">
          <input type="date" />
        </div>
        <div class="col-2">
          <button type="button" class="btn btn-success todo-button ">
           Add
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem1;
