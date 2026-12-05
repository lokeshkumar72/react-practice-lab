import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>Counter Testing</h2>

      <p data-testid="count-value">{count}</p>

      <button onClick={() => setCount((value) => value + 1)}>
        Increment
      </button>

      <button onClick={() => setCount((value) => value - 1)}>
        Decrement
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </section>
  );
}

export default Counter;
