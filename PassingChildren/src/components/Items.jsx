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
      <li classNameName="list-group-item">
        {props.AlphabeticalItems}

        {/* Normally onclick method in oneline */}
        {/* <button classNameName={`btn btn-info ${styles.btnClick}`}
        onClick={()=>
        console.log(`${props.AlphabeticalItems} 
        This item is buying`)}>Buy</button> */}

        {/* Normally passing the value in the reference variable */}
        {/* <button
          classNameName={`btn btn-info ${styles.btnClick}`}
          onClick={() => onHandleClick(props.AlphabeticalItems)}
        >
          Buy
        </button> */}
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
