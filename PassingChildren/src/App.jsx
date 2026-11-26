import "./App.css";
import Mapping from "./components/Mapping.jsx";
function App() {
  let items = [
    "Banana",
    "Mango",
    "Lemon",
    "Graphes"
  ];
  return (
    <>
      <Mapping itemsOfLetters={items} />
    </>
  );
}

export default App;
