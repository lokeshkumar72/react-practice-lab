import { useState } from "react";

function CounterChallenge() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <h2>1. Counter Challenge</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </section>
  );
}

export default CounterChallenge;
