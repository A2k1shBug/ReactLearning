import ErrorMessage from "./ErrorMessage.jsx";
import InputField from "./InputField.jsx";
import MapRendering from "./MapRendering.jsx";
import styles from "./Mapping.module.css";

function Mapping({ initialFruitItems, onHandleKeyDown }) {
  return (
    <>
      <h1 classNameName={styles.headingOfFruits}>List of fruits</h1>
      <InputField onKeyDown={onHandleKeyDown}></InputField>
      <ul classNameName="list-group ulContainer">
        <ErrorMessage ListOfItems={initialFruitItems} />
        <MapRendering itemsOfFruits={initialFruitItems} />
      </ul>
    </>
  );
}
export default Mapping;
