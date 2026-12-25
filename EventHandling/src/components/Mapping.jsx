import ErrorMessage from "./ErrorMessage.jsx";
import InputField from "./InputField.jsx";
import MapRendering from "./MapRendering.jsx";
import styles from "./Mapping.module.css";
function Mapping({ itemsOfLetters }) {
  const onHandleChange = (event) => {
    console.log(event.target.value);
  };
  return (
    <>
      <h1 classNameName={styles.headingOfFruits}>List of fruits</h1>

      <InputField onHandleChange={onHandleChange}> </InputField>
      <ul classNameName="list-group ulContainer">
        <ErrorMessage ListOfItems={itemsOfLetters} />
        <MapRendering itemsOfFruits={itemsOfLetters} />
      </ul>
    </>
  );
}
export default Mapping;
