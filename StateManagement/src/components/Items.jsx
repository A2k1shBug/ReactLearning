import styles from "./Items.module.css";
function Items({ AlphabeticalItems }) {
  let onHandleClick = () => {
    console.log(`${AlphabeticalItems} 
        This item is buying`);
  };

  return (
    <>
      <li classNameName="list-group-item">
        {AlphabeticalItems}
        <button
          classNameName={`btn btn-info ${styles.btnClick}`}
          onClick={onHandleClick}
        >
          Buy
        </button>
      </li>
    </>
  );
}
export default Items;
