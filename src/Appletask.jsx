import { useState } from "react";

function App() {
  const [appleCount, setAppleCount] = useState(0);

  const addApple = () => {
    setAppleCount(appleCount + 1);
  };

  const removeApple = () => {
    if (appleCount > 0) {
      setAppleCount(appleCount - 1);
    }
  };

  const reset = () => {
    setAppleCount(0);
  };

  return (
    <>
      <h1>Task-1</h1>

      <h2>Apples Count: {appleCount}</h2>

      <h3>
        {appleCount === 0
          ? "No Apples are left"
          : "Apples are Available"}
      </h3>

      <button onClick={addApple}>Add Apple</button>
      <br />
      <br />

      <button onClick={removeApple}>Remove Apple</button>
      <br />
      <br />

      <button onClick={reset}>Reset</button>
    </>
  );
}

export default App;