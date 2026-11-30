import styles from "./Items.module.css";
function Items(props) {

  // FirstWala
  // let onHandleClick = (itemsOfFruits) => {
  //   console.log(`${itemsOfFruits} 
  //       This item is buying`);
  // };

  let onHandleClick = () => {
    console.log(`${props.AlphabeticalItems} 
        This item is buying`);
  };


  return (
    <>
      <li className="list-group-item">
        {props.AlphabeticalItems}

        {/* Normally onclick method in oneline */}
        {/* <button className={`btn btn-info ${styles.btnClick}`}
        onClick={()=>
        console.log(`${props.AlphabeticalItems} 
        This item is buying`)}>Buy</button> */}

        {/* Normally passing the value in the reference variable */}
        {/* <button
          className={`btn btn-info ${styles.btnClick}`}
          onClick={() => onHandleClick(props.AlphabeticalItems)}
        >
          Buy
        </button> */}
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
