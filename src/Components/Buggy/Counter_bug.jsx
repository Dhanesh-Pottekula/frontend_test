import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const increment = () => {
    //increment the state by 2
    setCount(count + 1);
    setCount(count + 1);
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Counter</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>
        Increment
      </button>
    </div>
  );
}
