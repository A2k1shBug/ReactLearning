import ErrorMessage from "./ErrorMessage.jsx";
import Items from "./Items.jsx";
import MapRendering from "./MapRendering.jsx";
function Mapping({ itemsOfLetters }) {
  return (
    <>
      <h1>List of fruits</h1>
      <ul className="list-group ulContainer">
        <ErrorMessage ListOfItems={itemsOfLetters} />
        <MapRendering itemsOfFruits={itemsOfLetters}/>
      </ul>
    </>
  );
}
export default Mapping;
