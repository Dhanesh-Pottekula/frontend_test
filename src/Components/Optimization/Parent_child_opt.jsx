import React, { useState } from "react";

function Child({ onIncrement, value }) {
  console.log("🔴 Child rendered");

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <p>Value from parent: {value}</p>
      <button onClick={onIncrement}>Increment Value</button>
    </div>
  );
}

export default function Parent() {
  console.log("🔵 Parent rendered");

  const [value, setValue] = useState(0);
  const [counter, setCounter] = useState(0);// Unrelated state

  const handleIncrement = () => {
    setValue((v) => v + 1);
  };

  return (
    <div style={{ padding: "2rem" }}>

      <button onClick={() => setCounter((c) => c + 1)}>
        Unrelated counter: {counter}
      </button>

      <Child value={value} onIncrement={handleIncrement} />
    </div>
  );
}
