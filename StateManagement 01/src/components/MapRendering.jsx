import Items from "./Items.jsx";
import { useState } from "react";
function MapRendering({ itemsOfFruits }) {
  const [boughtItems, setBoughtItems] = useState([]);

  function handleBuyFruit(fruit) {
    setBoughtItems((previousItems) => [...previousItems, fruit]);
  }
  return (
    <>
      {itemsOfFruits.map((AlphabeticalItems, index) => {
        return (
          <Items
            key={index}
            AlphabeticalItems={AlphabeticalItems}
            bought={boughtItems.includes(AlphabeticalItems)}
            onBuyFruit={handleBuyFruit}
          ></Items>
        );
      })}
    </>
  );
}
export default MapRendering;
