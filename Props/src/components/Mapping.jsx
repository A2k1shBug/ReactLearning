import ErrorMessage from "./ErrorMessage.jsx";
import Items from "./Items.jsx";
function Mapping({ itemsOfLetters }) {
  return (
    <>
      <ul classNameName="list-group">
        <ErrorMessage ListOfItems={itemsOfLetters} />
        {itemsOfLetters.map((AlphabeticalItems) => {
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
