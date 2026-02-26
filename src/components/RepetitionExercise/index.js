import React, { useState } from "react";

export default function RepetitionExercise({ name, onBack }) {
  const [count, setCount] = useState(0);

  const increment = () => setCount((c) => c + 1);
  const reset = () => setCount(0);

  return (
    <div>
      <h1>{name}</h1>

      <p>
        Count: <strong>{count}</strong>
      </p>

      <button onClick={increment}>Increment</button>{" "}
      <button onClick={reset}>Reset</button>

      <div style={{ marginTop: "12px" }}>
        <button onClick={onBack}>Back</button>
      </div>
    </div>
  );
}
