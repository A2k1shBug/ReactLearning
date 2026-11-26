let RenderMapping = () => {
  let fruits = ["Apple", "Banana", "Mango", "Grapes", "Orange"];
  return (
    <>
       <ul className="list-group list-group-flush">
        {fruits.map((fruit) => {
          return (
            <li className="list-group-item" key={fruit}>
              {fruit}
            </li>
          );
        })
        }
      </ul>
      </>
  );
}
export default RenderMapping;
