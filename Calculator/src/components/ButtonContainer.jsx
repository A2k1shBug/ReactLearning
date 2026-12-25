import styles from './ButtonContainer.module.css';
function ButtonContainer() {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];

  return (
    <>
      <div classNameName={styles.buttonContainer}>
        {buttonNames.map((buttonItems, index) => (
          <button classNameName={styles.button} key= {index}>{buttonItems}</button>
        ))}
      </div>
    </>
  );
}
export default ButtonContainer;
