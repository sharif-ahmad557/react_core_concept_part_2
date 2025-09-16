import "./App.css";
import Batsman from "./assets/Batsman";
import Counter from "./assets/counter";
function App() {
  function handleClick() {
    alert("I am clicked!");
  }
  const handleClick3 = () => {
    alert("I am clicked-3!");
  };

  const handleClick5 = (num) => {
    const number = num + 5;
    alert(`I am clicked-5! The number is ${number}`);
  };

  return (
    <>
      <h2>Vite + React</h2>
      <Counter></Counter>

      {/* <button onClick="handleClick()">Click me</button> */}
      <button onClick={handleClick}>Click me</button>

      <button
        onClick={function handleClick() {
          alert("I am clicked-2");
        }}
      >
        Click me 2
      </button>
      <button onClick={handleClick3}>Click me 3</button>
      <button onClick={() => alert("I am clicked-4!")}>Click me 4</button>
      <button onClick={() => handleClick5(10)}>Click me 5</button>
      <Batsman></Batsman>
    </>
  );
}

export default App;
