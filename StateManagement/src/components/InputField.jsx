import styles from "./InputField.module.css";

function InputField({ onHandleKeyDown,valueUpdateText }) {
  return (
    <>
      <input
        className={styles.InputItem}
        type="text"
        placeholder="Enter the fruits items"
        onKeyDown={onHandleKeyDown}
      ></input>
      <p>{valueUpdateText}</p>
    </>
  );
}
export default InputField;
