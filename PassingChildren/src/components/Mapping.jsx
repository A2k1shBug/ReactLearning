import ErrorMessage from "./ErrorMessage.jsx";

import MapRendering from "./MapRendering.jsx";
import styles from"./Mapping.module.css";
function Mapping({ itemsOfLetters }) {
  return (
    <>
      <h1 classNameName={styles.headingOfFruits}>List of fruits</h1>
      <ul classNameName="list-group ulContainer">
        <ErrorMessage ListOfItems={itemsOfLetters} />
        <MapRendering itemsOfFruits={itemsOfLetters}/>
      </ul>
    </>
  );
}
export default Mapping;
