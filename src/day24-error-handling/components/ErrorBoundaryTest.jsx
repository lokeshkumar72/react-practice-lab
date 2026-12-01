import { useState } from "react";

function ErrorBoundaryTest() {
  const [crash, setCrash] = useState(false);

  if (crash) {
    throw new Error("Test error: Something went wrong!");
  }

  return (
    <section className="section">
      <h2>React Error Boundary Test</h2>
      <p className="section-description">
        Click below to simulate a rendering error.
      </p>
      <button onClick={() => setCrash(true)}>
        Simulate Error
      </button>
    </section>
  );
}

export default ErrorBoundaryTest;
