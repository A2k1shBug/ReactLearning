import styles from "./InputField.module.css";

function InputField({ onKeyDown }) {
  return (
    <>
      <input
        className={styles.InputItem}
        type="text"
        placeholder="Enter the fruits items"
        onKeyDown={onKeyDown}
      ></input>
    </>
  );
}
export default InputField;
