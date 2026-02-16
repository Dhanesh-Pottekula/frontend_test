import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const increment = () => {
    //increment the state by 2
    setCount(count + 1);
    // After 1 second, increment the state by 1
    incrementAfterOneSecond(count)
  }

  const incrementAfterOneSecond = (count) => {
    setTimeout(() => {
      setCount(count + 1);
    }, 1000);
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
