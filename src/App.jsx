import { useState } from "react";

function App() {
  const [score, setScore] = useState(0);
  const [balls, setBalls] = useState(0);
  const [wickets, setWickets] = useState(0);

  const play = (runs) => {
    if (balls >= 12 || wickets >= 10) return;

    setScore(score + runs);
    setBalls(balls + 1);
  };

  const wicket = () => {
    if (balls >= 12 || wickets >= 10) return;

    setWickets(wickets + 1);
    setBalls(balls + 1);
  };

  const reset = () => {
    setScore(0);
    setBalls(0);
    setWickets(0);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Cricket Score Board</h1>

      <h2>Cricket Score: {score}</h2>

      <button onClick={() => play(0)}>+0</button>
      <button onClick={() => play(1)}>+1</button>
      <button onClick={() => play(2)}>+2</button>
      <button onClick={() => play(3)}>+3</button>
      <button onClick={() => play(4)}>+4</button>
      <button onClick={() => play(5)}>+5</button>
      <button onClick={() => play(6)}>+6</button>
      <button onClick={() => play(7)}>+7</button>
      <button onClick={wicket}>W</button>

      <hr />

      <h3>Overs: {Math.floor(balls / 6)}.{balls % 6}</h3>
      <h3>Balls: {balls}/12</h3>

      <hr />

      <h3>Wickets: {wickets}/10</h3>

      <hr />

      <button onClick={reset}>Reset</button>

      {balls === 12 && <h2>🏁 Innings Over</h2>}
      {wickets === 10 && <h2>🏏 All Out</h2>}
    </div>
  );
}

export default App;