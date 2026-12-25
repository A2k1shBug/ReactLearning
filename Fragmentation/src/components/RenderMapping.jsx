let RenderMapping = () => {
  let fruits = ["Apple", "Banana", "Mango", "Grapes", "Orange"];
  return (
    <>
       <ul classNameName="list-group list-group-flush">
        {fruits.map((fruit) => {
          return (
            <li classNameName="list-group-item" key={fruit}>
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
