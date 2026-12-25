import "./App.css";
import ButtonContainer from "./components/ButtonContainer";
import Display from "./components/Display";
import { useState } from "react";

function App() {
  let [displayValue, setDisplayValue] = useState([]);

  let onHandleClick = (buttonText) => {
    if (buttonText === "C") {
      setDisplayValue("");
    } else if (buttonText === "=") {
      const result = eval(displayValue);
      setDisplayValue(result);
    } else {
      const newDisplayValue = displayValue + buttonText;
      setDisplayValue(newDisplayValue);
    }
  };
  return (
    <div classNameName="container">
      <center>
        <Display initializerButton={displayValue} />
        <ButtonContainer onButtonClicked={onHandleClick} />
      </center>
    </div>
  );
}

export default App;
