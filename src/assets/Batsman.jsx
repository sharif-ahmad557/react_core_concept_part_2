import { use, useState } from "react";

export default function Batsman() {
  const [score, setScore] = useState(0);
  const handleSingle = () => {
    setScore(score + 1);
  };
  const handleDouble = () => {
    setScore(score + 2);
  };
  const handleFour = () => {
    setScore(score + 4);
  };
  const handleSix = () => {
    setScore(score + 6);
  };
  const handleSixes = () => {
    setScore(score + 1);
    
  };
  const scoreStyle = {
    border: "2px solid red",
    margin: "20px",
    padding: "20px",
  };
  return (
    <div style={scoreStyle}>
      <h3>Player: Bangla Batsman</h3>
      {/* <p><small>six: {sixes}</small></p> */}
      {score > 50 ? <h4>Star Player</h4> : <h4>Normal Player</h4>}
      <p>Score: {score}</p>
      <button onClick={handleSingle}>singles</button>
      <button onClick={handleDouble}>doubles</button>
      <button onClick={handleFour}>fours</button>
      <button onClick={handleSix}>sixes</button>
    </div>
  );
}
