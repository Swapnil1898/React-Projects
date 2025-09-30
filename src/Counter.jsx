import React, { useState } from "react";
import './Counter.css'


const Counter = () => {
  const [count, setCount] = useState(0); // initial value 8

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Counter: {count}</h2>
      <button onClick={increment} style={{ marginRight: "10px" }}>Increment</button>
      <button onClick={decrement} style={{ marginRight: "10px" }}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};
export default Counter