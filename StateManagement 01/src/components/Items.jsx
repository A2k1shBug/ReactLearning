import styles from "./Items.module.css";
function Items({ AlphabeticalItems, bought, onBuyFruit  }) {
  return (
    <>
      <li classNameName={`list-group-item ${bought ? "active" : ""}`}>
        {AlphabeticalItems}
        <button
          classNameName={`btn btn-info ${styles.btnClick}`}
          onClick={() => onBuyFruit(AlphabeticalItems)}
        >
          Buy
        </button>
      </li>
    </>
  );
}
export default Items;
