import "./App.css";
import Container from "./components/Container.jsx";
import Mapping from "./components/Mapping.jsx";
import { useState } from "react";

function App() {
  // let items = ["Watermelon", "Pineapple", "Strawberry", "Orange", "Papaya"];
  const [initialFruitItems, setFruitItems] = useState([
    "Banana",
    "Mango",
    "Lemon",
    "Grapes",
  ]);

  let onKeyDown = (event) => {
    if (event.key === "Enter") {
      console.log(event.target.value);
      let newItemOfFruits = event.target.value;
      setFruitItems( [...initialFruitItems, newItemOfFruits]);
      event.target.value = "";
    }
    
  };
  return (
    <>
      <Container>
        <Mapping
          initialFruitItems={initialFruitItems}
          onHandleKeyDown={onKeyDown}
        />
      </Container>
    </>
  );
}

export default App;
