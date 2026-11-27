import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>React Counter Practice</h2>
      <h3>Count: {count}</h3>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>

      <button onClick={() => setCount((prev) => prev - 1)}>
        Decrement
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
