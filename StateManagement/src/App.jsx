import "./App.css";
import Container from "./components/Container.jsx";
import Mapping from "./components/Mapping.jsx";
function App() {
  let items = [
    "Banana",
    "Mango",
    "Lemon",
    "Grapes",
    "Watermelon",
    "Pineapple",
    "Strawberry",
    "Orange",
    "Papaya",
  ];

  
  return (
    <>
      <Container>
        <Mapping itemsOfLetters={items} />
      </Container>
    </>
  );
}

export default App;
