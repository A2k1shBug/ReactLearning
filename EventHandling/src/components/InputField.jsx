import styles from "./InputField.module.css";

function InputField({ onHandleChange }) {
  return (
    <>
      <input
        classNameName={styles.InputItem}
        type="text"
        placeholder="Enter the fruits items"
        onChange={onHandleChange}
      ></input>
    </>
  );
}
export default InputField;
