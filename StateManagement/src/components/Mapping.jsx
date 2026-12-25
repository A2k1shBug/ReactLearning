import ErrorMessage from "./ErrorMessage.jsx";
import InputField from "./InputField.jsx";
import MapRendering from "./MapRendering.jsx";
import styles from "./Mapping.module.css";
import { useState } from "react";
function Mapping({ itemsOfLetters }) {
  let stateItems = useState();
  let initailText = stateItems[0];
  let setTextItem = stateItems[1];

  const onHandleKeyDown = (event) => {
    if (event.key === "Enter") {
      console.log(event.target.value);
      setTextItem(event.target.value);
      event.target.value = "";
    }
  };
  return (
    <>
      <h1 classNameName={styles.headingOfFruits}>List of fruits</h1>

      <InputField
        onHandleKeyDown={onHandleKeyDown}
        valueUpdateText={initailText}
      ></InputField>
      <ul classNameName="list-group ulContainer">
        <ErrorMessage ListOfItems={itemsOfLetters} />
        <MapRendering itemsOfFruits={itemsOfLetters} />
      </ul>
    </>
  );
}
export default Mapping;
