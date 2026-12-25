//Fragementation <> </>
//<React.Fragment> </React.Fragment>
function Fragment() {
  //Conditional Rendering
  //if and else
  //empty array passing
  let food = [];
  // if(food.length === 0) {
  //   return <h1>No Food Available</h1>;
  // }

  //let food = ["Dhal", "Bhat", "Milk", "Green Vegetable", "Cheese"];

  //   return (
  //     <>
  //       <h1>Healthy Food</h1>
  //     {food.length === 0 && <h2>No Food Available</h2>}
  //       <ul classNameName="list-group list-group-flush">
  //         {food.map((item) => {
  //           return (
  //             <li classNameName="list-group-item" key={item}>
  //               {item}
  //             </li>
  //           );
  //         })}
  //       </ul>
  //     </>
  //   );
  // }

  /// Ternary Operator
  // let message =
  //   foods.length === 0
  //     ? <h1>No Food Is Available</h1>
  //     : null;
  //pass as {message}
  return (
    <>
      <h1>Healthy Food</h1>

      {food.length === 0 ? (
        <h2>No Food Available</h2>
      ) : (
        <ul classNameName="list-group list-group-flush">
          {food.map((item) => (
            <li classNameName="list-group-item" key={item}>
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default Fragment;
