import styles from "./Items.module.css";
function Items({ AlphabeticalItems }) {
  let onHandleClick = () => {
    console.log(`${AlphabeticalItems} 
        This item is buying`);
  };

  return (
    <>
      <li className="list-group-item">
        {AlphabeticalItems}
        <button
          className={`btn btn-info ${styles.btnClick}`}
          onClick={onHandleClick}
        >
          Buy
        </button>
      </li>
    </>
  );
}
export default Items;
