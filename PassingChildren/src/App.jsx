import "./App.css";
import Mapping from "./components/Mapping.jsx";
function App() {
  let items = [
    "An item",
    "A second item",
    "A third item",
    "A fourth item",
    "And a fifth one",
  ];
  return (
    <>
      <Mapping itemsOfLetters={items} />
    </>
  );
}

export default App;
