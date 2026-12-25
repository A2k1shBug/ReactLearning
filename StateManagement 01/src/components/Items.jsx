import styles from "./Items.module.css";
function Items({ AlphabeticalItems, bought, onBuyFruit  }) {
  return (
    <>
      <li className={`list-group-item ${bought ? "active" : ""}`}>
        {AlphabeticalItems}
        <button
          className={`btn btn-info ${styles.btnClick}`}
          onClick={() => onBuyFruit(AlphabeticalItems)}
        >
          Buy
        </button>
      </li>
    </>
  );
}
export default Items;
