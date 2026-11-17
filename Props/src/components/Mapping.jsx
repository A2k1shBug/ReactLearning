import ErrorMessage from "./ErrorMessage.jsx";
import Items from "./Items.jsx";
function Mapping() {
  let items = [
    "An item",
    "A second item",
    "A third item",
    "A fourth item",
    "And a fifth one",
  ];

  return (
    <>
      <ul className="list-group">
        <ErrorMessage ListOfItems={items} />
        {items.map((AlphabeticalItems) => {
          return (
            <Items
              key={AlphabeticalItems}
              AlphabeticalItems={AlphabeticalItems}
            ></Items>
          );
        })}
      </ul>
    </>
  );
}
export default Mapping;
